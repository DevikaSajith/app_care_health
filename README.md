# Mini Healthcare Support Web App

A mini web application built for a Healthcare NGO/Support center. It allows users to fill out a registration form (for patient help or volunteers) and provides a rule-based AI chatbot to quickly answer Frequently Asked Questions.

## Tech Stack
-   **Frontend:** HTML, Vanilla CSS (Premium & modern UI), Vanilla JavaScript.
-   **Backend:** Python 3, Flask.
-   **Database:** SQLite.
-   **AI/Automation:** A rule-based Chatbot integrated via REST API.
-   **Deployment:** Pre-configured for deployment on Render.

## AI Feature: Chatbot Concept
The application includes an AI automation feature in the form of a rule-based chatbot. It allows instantaneous answers to common user queries without manual intervention from the NGO staff. 

*   Users can ask: "How to register?", "What are the timings?", or "How can I volunteer?".
*   The backend contains predefined responses and uses keyword matching to provide instant, helpful replies.

## How to Run Locally

1. Ensure you have Python installed.
2. Clone the repository and navigate into the folder.
3. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate # On Windows use `venv\Scripts\activate`
   ```
4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Run the application:
   ```bash
   python app.py
   ```
6. Open your browser and navigate to `http://127.0.0.1:5000/`.

## Live Hosted Link
_To be updated upon deployment. Example: `https://healthcare-support-app.onrender.com`_
