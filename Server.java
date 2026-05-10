import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;
import java.io.*;
import java.net.InetSocketAddress;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;
import java.util.stream.Collectors;
import java.time.Instant;

public class Server {
    private static final String DB_FILE = "database.json";

    public static void main(String[] args) throws IOException {
        int port = 8092;
        ensureDbExists();
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        
        server.createContext("/api/login", new LoginHandler());
        server.createContext("/api/save-results", new SaveResultsHandler());
        server.createContext("/api/admin/stats", new StatsHandler());
        server.createContext("/", new StaticHandler());
        
        server.setExecutor(null); 
        System.out.println("Server started on http://localhost:" + port);
        server.start();
    }

    private static void ensureDbExists() throws IOException {
        File file = new File(DB_FILE);
        if (!file.exists()) {
            String initialJson = "{\"users\": [{\"username\": \"chroma_manager\", \"password\": \"password123\", \"role\": \"admin\", \"results\": null, \"created_at\": \"" + Instant.now().toString() + "\"}]}";
            Files.write(Paths.get(DB_FILE), initialJson.getBytes());
        }
    }

    static class LoginHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange t) throws IOException {
            if (!t.getRequestMethod().equals("POST")) {
                t.sendResponseHeaders(405, -1);
                return;
            }
            String body = new BufferedReader(new InputStreamReader(t.getRequestBody())).lines().collect(Collectors.joining("\n"));
            String username = body.contains("\"username\":\"") ? body.split("\"username\":\"")[1].split("\"")[0] : "unknown";
            
            // Basic persistence logic
            String dbContent = new String(Files.readAllBytes(Paths.get(DB_FILE)));
            
            // Find existing user in the JSON string
            String user = null;
            for (String u : dbContent.split("\\{")) {
                if (u.contains("\"username\": \"" + username + "\"")) {
                    user = u;
                    break;
                }
            }

            if (user == null) {
                // NEW USER: Add them to the database file permanently
                String newUserJson = ",\n    {\n      \"username\": \"" + username + "\",\n      \"role\": \"user\",\n      \"results\": null,\n      \"created_at\": \"" + java.time.Instant.now().toString() + "\"\n    }";
                
                // Find the end of the users array and insert the new user
                int arrayEnd = dbContent.lastIndexOf("]");
                String updatedDb = dbContent.substring(0, arrayEnd) + newUserJson + "\n  ]" + dbContent.substring(arrayEnd + 1);
                
                Files.write(Paths.get(DB_FILE), updatedDb.getBytes());
                
                String response = "{\"success\": true, \"user\": {\"username\": \"" + username + "\", \"role\": \"user\", \"results\": null}}";
                sendResponse(t, response);
            } else {
                // EXISTING USER: Regular login
                String role = user.contains("\"role\": \"admin\"") ? "admin" : "user";
                String results = extractField(user, "results");
                String response = "{\"success\": true, \"user\": {\"username\": \"" + username + "\", \"role\": \"" + role + "\", \"results\": \"" + results + "\"}}";
                sendResponse(t, response);
            }
        }
    }

    static class SaveResultsHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange t) throws IOException {
            if (!t.getRequestMethod().equals("POST")) {
                t.sendResponseHeaders(405, -1);
                return;
            }
            InputStream is = t.getRequestBody();
            String body = new String(is.readAllBytes());
            
            String username = extractField(body, "username");
            String results = extractField(body, "results");
            
            if (username.isEmpty()) {
                sendResponse(t, "{\"success\": false, \"message\": \"Missing username\"}");
                return;
            }

            String dbContent = new String(Files.readAllBytes(Paths.get(DB_FILE)));
            
            // Look for the user and update their results field
            String userPattern = "(\"username\":\\s*\"" + username + "\",.*?\"results\":\\s*\")[^\"]*(\")";
            String updatedDb = dbContent.replaceAll(userPattern, "$1" + results + "$2");
            
            // Handle users who might have results as null or missing
            if (updatedDb.equals(dbContent)) {
                 updatedDb = dbContent.replace("\"username\": \"" + username + "\", \"results\": null", 
                                             "\"username\": \"" + username + "\", \"results\": \"" + results + "\"");
            }
            
            Files.write(Paths.get(DB_FILE), updatedDb.getBytes());
            sendResponse(t, "{\"success\": true}");
        }
    }

    static class StatsHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange t) throws IOException {
            String dbContent = new String(Files.readAllBytes(Paths.get(DB_FILE)));
            
            // Extract the users array content
            int start = dbContent.indexOf("[");
            int end = dbContent.lastIndexOf("]");
            String usersPart = dbContent.substring(start + 1, end);
            
            // Split by user objects and filter out admins
            String[] userObjects = usersPart.split("(?<=}),\\s*");
            StringBuilder filteredJson = new StringBuilder("[");
            boolean first = true;
            
            for (String userObj : userObjects) {
                if (userObj.trim().isEmpty()) continue;
                if (!userObj.contains("\"role\": \"admin\"")) {
                    if (!first) filteredJson.append(", ");
                    
                    // Improved extraction with regex to handle spaces and quotes better
                    String username = extractField(userObj, "username");
                    String results = extractField(userObj, "results");
                    String createdAt = extractField(userObj, "created_at");
                    
                    filteredJson.append("{")
                                .append("\"username\": \"").append(username).append("\", ")
                                .append("\"results\": \"").append(results).append("\", ")
                                .append("\"created_at\": \"").append(createdAt).append("\"")
                                .append("}");
                    first = false;
                }
            }
            filteredJson.append("]");
            sendResponse(t, filteredJson.toString());
        }
    }

    private static String extractField(String json, String field) {
        String pattern = "\"" + field + "\":\\s*\"?([^\",}]+)\"?";
        java.util.regex.Matcher m = java.util.regex.Pattern.compile(pattern).matcher(json);
        return m.find() ? m.group(1).trim() : "";
    }

    static class StaticHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange t) throws IOException {
            String path = t.getRequestURI().getPath();
            if (path.equals("/")) path = "/index.html";
            Path file = Paths.get("." + path);
            if (Files.exists(file) && !Files.isDirectory(file)) {
                String contentType = "text/html";
                if (path.endsWith(".css")) contentType = "text/css";
                else if (path.endsWith(".js")) contentType = "text/javascript";
                else if (path.endsWith(".png")) contentType = "image/png";
                else if (path.endsWith(".jpg")) contentType = "image/jpeg";
                byte[] response = Files.readAllBytes(file);
                t.getResponseHeaders().set("Content-Type", contentType);
                t.sendResponseHeaders(200, response.length);
                t.getResponseBody().write(response);
            } else {
                t.sendResponseHeaders(404, -1);
            }
            t.getResponseBody().close();
        }
    }

    private static void sendResponse(HttpExchange t, String response) throws IOException {
        t.getResponseHeaders().set("Content-Type", "application/json");
        t.sendResponseHeaders(200, response.getBytes().length);
        OutputStream os = t.getResponseBody();
        os.write(response.getBytes());
        os.close();
    }
}
