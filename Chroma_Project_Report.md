# MANGALORE UNIVERSITY
## ST. ALOYSIUS COLLEGE (AUTONOMOUS)
### MANGALORE - 575003

---

# A MINI PROJECT REPORT ON
## "CHROMA: A SOPHISTICATED COLOR ANALYSIS AND STYLE RECOMMENDATION SYSTEM"

**Submitted in partial fulfillment of the requirements for the award of the degree of**
### BACHELOR OF COMPUTER APPLICATIONS (BCA)

**BY**  
**[STUDENT NAME]**  
**UUCMS REG. NO: [REG NO]**

**UNDER THE GUIDANCE OF**  
**[GUIDE NAME]**  
**LECTURER, DEPARTMENT OF COMPUTER SCIENCE**

**DEPARTMENT OF COMPUTER SCIENCE**  
**MAY 2026**

---

## CERTIFICATE

This is to certify that the Mini Project titled 
**"Chroma: A Sophisticated Color Analysis and Style Recommendation System"**
is a bonafide work carried out by 
**[STUDENT NAME]**
in partial fulfillment of the requirements for the award of the degree of Bachelor of Computer Applications by Mangalore University during the academic year 2025-2026.

The project has been carried out under the guidance of 
**[GUIDE NAME]**, Lecturer, Department of Computer Science, St. Aloysius College (Autonomous), Mangalore.

<br><br>

**Head of Department** | **Project Supervisor**
--- | ---
Department of Computer Science | [GUIDE NAME]
St. Aloysius College (Autonomous) | 

**(Seal)**

---

## DECLARATION

I hereby declare that the project titled 
**"Chroma: A Sophisticated Color Analysis and Style Recommendation System"**
submitted by me is based on my original work and has not been submitted to any other University or Institution for the award of any degree or diploma.

I further declare that the information presented in this project is true and correct to the best of my knowledge and belief.

**Place:** Mangalore  
**Date:** May 8, 2026

**Signature of the Candidate**  
**[STUDENT NAME]**  
**UUCMS Reg. No: [REG NO]**

---

## ACKNOWLEDGEMENT

I wish to express my sincere gratitude to the Principal, St. Aloysius College (Autonomous), Mangalore, for providing me with the opportunity to pursue my BCA degree and for the excellent facilities provided for the successful completion of this project.

I am deeply indebted to my guide, **[GUIDE NAME]**, Lecturer, Department of Computer Science, for their constant encouragement, valuable guidance, and insightful suggestions throughout the course of this project. 

I extend my sincere thanks to the Head of the Department of Computer Science and all the faculty members for their support and encouragement.

Above all, I thank the Almighty for the strength and perseverance to complete this project successfully.

**[STUDENT NAME]**

---

## TABLE OF CONTENTS

Chapter | Title | Page No.
--- | --- | ---
I | INTRODUCTION | 1
II | METHODOLOGY | 15
III | ANALYSIS AND INTERPRETATION | 32
IV | CONCLUSION | 45
- | Bibliography | 52
- | Appendix A: User Manual | 54

---

## CHAPTER I: INTRODUCTION

### 1.1 Project Overview
In the contemporary digital landscape, Chroma is a professional-grade web application designed to bridge the gap between complex color theory and everyday personal styling. By leveraging advanced skin undertone analysis and seasonal color mapping, Chroma provides users with a scientifically-backed, personalized color palette for fashion and cosmetics.

### 1.2 The Science of Color Theory
The three pillars of color analysis are Hue, Value, and Chroma. Chroma's core algorithm is designed to isolate the skin's undertone through a series of behavioral and observational data points, mapping users to one of four seasonal profiles: Winter, Summer, Spring, or Autumn.

### 1.7 Technical Architecture (SPA Pattern)
Chroma follows a Single Page Application (SPA) architecture, using JavaScript to dynamically swap Views (Login, Quiz, Results). 
*   **View Layer**: HTML5 and CSS3.
*   **Logic Layer**: Vanilla JavaScript (`app.js`).
*   **Storage Layer**: Browser `localStorage` and server-side `database.json`.
*   **Host Layer**: Custom Java `HttpServer`.

---

## CHAPTER III: ANALYSIS AND INTERPRETATION

### 3.1 Technical Implementation Details
The application is built using a Design System approach, ensuring visual consistency via CSS design tokens and semantic HTML5 structure.

### 3.4 Quality Assurance & Testing (Source Code)

#### 1. Server-Side Persistence (Server.java)
```java
// Updated Java Implementation for Data Persistence
public class Server {
    private static final String DB_FILE = "database.json";
    public static void main(String[] args) throws IOException {
        int port = 8086;
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        server.createContext("/api/login", new LoginHandler());
        server.createContext("/api/save-results", new SaveResultsHandler());
        server.createContext("/api/admin/stats", new StatsHandler());
        server.createContext("/", new StaticHandler());
        server.start();
    }
}
```

#### 2. Logic Engine (app.js)
```javascript
function calculateResults() {
    const counts = { cool: 0, warm: 0, neutral: 0 };
    state.answers.forEach(val => {
        if (counts[val] !== undefined) counts[val]++;
    });
    // Majority Vote Logic
    let winner = 'neutral';
    if (counts.cool > counts.warm && counts.cool > counts.neutral) winner = 'cool';
    if (counts.warm > counts.cool && counts.warm > counts.neutral) winner = 'warm';
    return winner;
}
```

---

## CHAPTER IV: CONCLUSION

### 4.1 Major Findings
The project successfully proved that professional-grade color analysis can be democratized using web technology. Using a Java-based backend ensured compatibility in restricted environments while maintaining full data persistence.

---
