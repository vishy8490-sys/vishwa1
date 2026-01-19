# Lumina AI Tutor 🎓

Lumina is a state-of-the-art AI-powered tutoring platform designed to help students master complex subjects through interactive dialogue. By leveraging the **Feynman Technique**, Lumina encourages students to explain concepts in their own words, ensuring deep understanding rather than rote memorization.

![Lumina Preview](https://picsum.photos/seed/lumina-preview/1200/600)

## 🌟 Features

- **The Feynman Method**: Our AI is specifically prompted to guide you through explaining concepts simply.
- **Adaptive Learning**: Real-time difficulty adjustment based on your responses.
- **Multidisciplinary**: Pre-configured support for Mathematics, Physics, Computer Science, Philosophy, and Biology.
- **Beautiful Interface**: A modern, responsive design built with Tailwind CSS and the "Outfit" typography.
- **Powered by Gemini**: Utilizes the `gemini-3-flash-preview` model for fast, intelligent, and encouraging responses.

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI Engine**: [Google Gemini API (@google/genai)](https://ai.google.dev/)
- **Typography**: Google Fonts (Inter & Outfit)

## 🚀 Getting Started

### Prerequisites

- A modern web browser.
- A Google Gemini API Key (get one at [Google AI Studio](https://aistudio.google.com/)).

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/lumina-ai-tutor.git
   cd lumina-ai-tutor
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your environment variables:
   Create a `.env` file in the root directory and add your API key:
   ```env
   API_KEY=your_gemini_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## 🧠 How it Works

Lumina uses a specialized system instruction that acts as a pedagogical framework. It doesn't just give answers; it provides hints, asks clarifying questions, and relates abstract theories to real-world examples to build mental models.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
Built with ❤️ for learners everywhere.
