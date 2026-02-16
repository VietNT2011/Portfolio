# Nguyễn Thanh Viết - Interactive Portfolio

A premium, modern, and interactive personal portfolio website designed with "Antigravity" principles. This project features a physics-based UI, a dynamic blog system, and a secure admin dashboard.

![Portfolio Preview](https://cdn.pixabay.com/photo/2016/06/25/12/48/go-pro-1478810_1280.jpg) 
*(Note: Replace with your actual project screenshot after deployment)*

## 🚀 Key Features

- **Interactive Physics Environment**: Utilizing `Matter.js` to create engaging backgrounds and draggable UI elements.
- **Dynamic Blog System**: A full-featured blog with Markdown support, allowing for rich content creation.
- **Admin Dashboard**: A secure portal powered by Supabase Auth for managing blog posts and project details.
- **Responsive & Premium UI**: Mobile-first design with smooth GSAP animations and Framer Motion transitions.
- **Theme Support**: Seamless switching between Light and Dark modes.
- **Custom Interactions**: Specialized cursor effects and smooth scrolling for a premium desktop experience.

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/), [Vite](https://vitejs.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/), [GSAP](https://greensock.com/gsap/)
- **Physics**: [Matter.js](https://brm.io/matter-js/)
- **Backend/Database**: [Supabase](https://supabase.com/) (Auth, Database, Storage)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS with custom design tokens

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Supabase account and project

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

- `src/components/`: Reusable UI components (Hero, About, Projects, Contact, PhysicsEnvironment, etc.)
- `src/pages/`: Main page components (Blog, BlogPost, Admin, Login)
- `src/lib/`: Library configurations (Supabase client)
- `src/App.jsx`: Main application routing and theme logic
- `index.html`: Entry point

## 📄 License

This project is licensed under the ISC License.

---
Built with ❤️ by **Nguyễn Thanh Viết**
