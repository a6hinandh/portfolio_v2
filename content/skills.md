---
# The tool wall and the resume's skills section.
#
# `tools`: shown on the home page's tool wall. Each must appear in at least one
#   project's `stack`, and every project stack item must be listed under some
#   group, or the build stops and names it. The build counts and the
#   /tools/<name>/ pages are worked out from the projects, so nothing here
#   needs a number.
# `extra`: shown on the resume only: practices, and tools no listed project
#   uses yet.
groups:
- label: Languages
  tools: [Python, TypeScript, JavaScript, Kotlin, Dart]
- label: AI & ML
  tools: [Google Gemini, PyTorch, scikit-learn, LightGBM, SHAP, TensorFlow Lite, ONNX Runtime, OpenCV, Tesseract OCR, Google Cloud Vision, Vosk, Sarvam AI, Google OR-Tools, PennyLane]
  extra: [Prompt Engineering, RAG Pipelines, Computer Vision, Speech Recognition, Semantic Search, Hugging Face, LangChain]
- label: Frontend
  tools: [React, Next.js, Tailwind CSS, Vite, Recharts, Leaflet, Streamlit]
  extra: [Framer Motion, GSAP, Three.js]
- label: Mobile & desktop
  tools: [Flutter, React Native, Expo, Jetpack Compose, Tauri]
  extra: [CameraX, Room Database]
- label: Backend
  tools: [FastAPI, Node.js, Express]
  extra: [REST APIs, WebSockets, Real-time Systems, Scheduled Jobs]
- label: Data & Storage
  tools: [Supabase, PostgreSQL, MongoDB, Firebase, Neo4j, SQLite, SQLCipher, FAISS, Pinecone]
  extra: [Vector Databases]
- label: Numerics
  tools: [NumPy, SciPy, Numba, Polars]
- label: Infrastructure & Tools
  tools: [Docker, Prometheus, OpenTelemetry]
  extra: [GitHub Actions, CI/CD, Playwright, Pytest, Render]
- label: Engineering
  extra: [Constraint Programming, Optimization Algorithms, Rate Limiting, Authentication, Role-based Access Control, Observability, Fault Tolerance, Data Visualization]
---
