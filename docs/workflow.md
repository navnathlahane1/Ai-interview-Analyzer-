# Workflow Diagram

## User Journey

1. **Signup / Login**
   - Candidate registers and logs in
   - JWT token is issued for secure API requests

2. **Interview Submission**
   - User uploads audio or video file
   - Backend stores file and starts analysis pipeline

3. **AI Processing**
   - Speech-to-text transcription
   - NLP answer analysis
   - Voice metrics extraction
   - Facial emotion detection

4. **Scoring & Feedback**
   - Weighted score computation
   - Personalized feedback generation
   - Recommendations and hiring suggestion

5. **Dashboard Review**
   - User views overall score and section analytics
   - Emotion graphs and performance cards update
   - Historical interview reports are displayed
