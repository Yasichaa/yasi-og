# Chroma Project | Viva Preparation Guide

This guide covers potential questions and professional answers regarding the architecture and implementation of the Chroma Color Analysis system.

## 1. General Project Overview

**Q: What is the main objective of the Chroma project?**
**A:** Chroma is a professional color analysis system designed to help users identify their skin undertones and provide curated fashion and makeup palettes. It uses a scientific approach to color theory, mapping user responses to seasonal color profiles (Summer/Winter, Spring/Autumn, or Universal).

**Q: Who is the target audience for this application?**
**A:** Fashion enthusiasts, makeup artists, and individuals looking to enhance their personal style by choosing colors that naturally complement their complexion.

---

## 2. Technical Architecture

**Q: What is your tech stack and why did you choose it?**
**A:** 
- **Frontend:** HTML5, CSS3 (Vanilla), and JavaScript (ES6+). I chose vanilla CSS for custom aesthetics and precise control over the design system.
- **Backend/Database:** Supabase (BaaS). I used Supabase because it provides real-time database capabilities, easy cloud storage, and is highly scalable compared to a traditional local server.
- **Server:** A Java-based static server handles the initial file delivery.

**Q: How do the different parts of your application communicate?**
**A:** The frontend (JavaScript) communicates directly with the Supabase API using the Supabase JavaScript SDK. When a user finishes the quiz, the results are sent via an `UPDATE` request to the Supabase `users` table.

---

## 3. Database & Logic

**Q: Why did you integrate Supabase instead of just using LocalStorage?**
**A:** While LocalStorage is great for "Demo Mode" or offline sessions, it is limited to a single browser. Supabase allows for **centralized data storage**, meaning an admin can view results from all users across different devices in the Admin Panel.

**Q: Explain the logic behind your color analysis quiz.**
**A:** Each question in the quiz is weighted toward three categories: **Cool**, **Warm**, or **Neutral**. We track the frequency of these answers in a state object. At the end of the quiz, the category with the highest count is declared the "winner," and the corresponding palette is displayed.

**Q: How does the Admin Panel fetch its data?**
**A:** The Admin Panel uses the `supabaseClient` to perform a `SELECT *` query on the `users` table, ordered by `created_at`. It then dynamically generates HTML table rows to display the user names, their analysis results, and the date of completion.

---

## 4. Security & Error Handling

**Q: How did you handle security for the Admin Panel?**
**A:** I implemented two layers of security:
1. **Frontend Check:** The `admin.html` page checks `localStorage` for an `admin` role before rendering. If not found, it redirects to the login page.
2. **Supabase RLS:** I configured Row Level Security (RLS) policies in Supabase to control who can read or write data (though for this demo, a public policy is used for simplicity).

**Q: What happens if the internet connection is lost or the database is down?**
**A:** I implemented a **Robust Fallback System**. The code checks if the Supabase client is available; if it fails, it automatically saves the data to the browser's `localStorage` (`chroma_local_db`). The Admin Panel also checks this local storage as a backup so no data is ever lost.

---

## 5. Future Enhancements

**Q: If you had more time, what features would you add?**
**A:** 
- **Authentication:** Implementing full email/password sign-up via Supabase Auth.
- **AI Integration:** Using a camera to detect skin tone automatically via computer vision.
## 6. Resilience & Reliability

**Q: What if your site gets overloaded with thousands of users and crashes?**
**A:** This is handled by the **Scalability** of the modern architecture I chose:
1. **Serverless Infrastructure:** By using **Supabase**, I am leveraging a serverless backend that automatically scales its resources based on traffic. It can handle thousands of concurrent connections without manual intervention.
2. **CDN Distribution:** The frontend (HTML/CSS/JS) is static, which allows it to be served via a **Content Delivery Network (CDN)**. This distributes the traffic across hundreds of servers worldwide, so no single server ever gets "overloaded."
3. **Optimized Payloads:** The application is extremely lightweight (Vanilla JS), which minimizes server bandwidth and ensures fast load times even during high traffic periods.
4. **Client-Side Processing:** Most of the "work" (calculating the quiz results) happens on the user's computer, not on the server. This significantly reduces the server-side load compared to traditional applications.

**Q: What happens if your site or database crashes during a session?**
**A:** I have built the application with **Resilience** as a priority:
1. **Local-First Architecture:** If the Supabase database crashes or the user loses internet connection, the application automatically catches the error and saves the quiz results to the browser's `localStorage`. This ensures the user's progress is never lost.
2. **Graceful Degradation:** The UI is designed to function even without a backend. If the database is unreachable, the user is automatically put into **"Demo Mode."** They can still see their results and recommendations; only the cloud synchronization is temporarily disabled.
3. **Decoupled Components:** The quiz logic is entirely frontend-based. This means a crash in the database doesn't "freeze" the quiz.
4. **Reliable Hosting:** The site is designed to be hosted on high-availability platforms (like Vercel or GitHub Pages), which use Global CDNs to ensure the static files are always accessible even if one server goes down.

**Q: How do you handle errors in your JavaScript code?**
**A:** I use **Global Exception Handling** (try-catch blocks) around critical functions like `calculateResults`. This prevents a single error in the database connection from crashing the entire user interface.
