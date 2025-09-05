# Freelance Marketplace Frontend

A modern React-based frontend for a comprehensive freelance marketplace platform. Built with React 18, TypeScript, Tailwind CSS, and Redux Toolkit.

## 🚀 Features

### Authentication & User Management
- ✅ User registration (Freelancers & Clients)
- ✅ User login/logout
- ✅ JWT token management
- ✅ Role-based access control
- ✅ Mock authentication system for development

### User Interface
- ✅ Responsive design with Tailwind CSS
- ✅ Modern, clean UI components
- ✅ Mobile-first approach
- ✅ Dark/light theme support (configurable)

### Demo Accounts
The application includes pre-configured demo accounts for testing:

- **Freelancer**: `freelancer@demo.com` / `password123`
- **Client**: `client@demo.com` / `password123`
- **Admin**: `admin@demo.com` / `password123`

## 🛠 Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit + RTK Query
- **Routing**: React Router DOM
- **Form Handling**: React Hook Form
- **Icons**: Lucide React
- **Build Tool**: Create React App

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Edolyne6/freelance-frontend.git
   cd freelance-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🚀 Available Scripts

- `npm start` - Runs the development server
- `npm build` - Creates a production build
- `npm test` - Runs the test suite
- `npm run eject` - Ejects from Create React App (one-way operation)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── services/           # API services and mock data
├── store/              # Redux store configuration
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── App.tsx             # Main app component
├── index.tsx           # App entry point
└── index.css           # Global styles
```

## 🔧 Configuration

### Backend Integration
By default, the frontend uses mock services for development. To connect to a real backend:

1. Update the API base URL in `src/services/api.ts`
2. Replace mock services with real API calls
3. Configure authentication endpoints

### Environment Variables
Create a `.env` file in the root directory:

```env
REACT_APP_API_BASE_URL=http://localhost:5000/api
REACT_APP_ENVIRONMENT=development
```

## 🎨 Styling

This project uses Tailwind CSS for styling:
- Utility-first CSS framework
- Responsive design patterns
- Custom color scheme
- Component-based styling approach

## 🧪 Development Features

### Mock Authentication
The application includes a comprehensive mock authentication system that simulates:
- User registration and login
- JWT token handling
- Role-based permissions
- Session management

### Demo Data
Pre-loaded with demo accounts and sample data for immediate testing and development.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify/Vercel
The build folder can be deployed to any static hosting service:
- Drag and drop the `build` folder to Netlify
- Connect your GitHub repository to Vercel
- Use the built-in CI/CD pipelines

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🔗 Related Projects

- **Backend API**: [Link to backend repository when available]
- **Mobile App**: [Link to mobile app when available]

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Email: exedolyne@gmail.com

## 🎯 Roadmap

- [ ] Task/Project management
- [ ] Messaging system
- [ ] Payment integration
- [ ] File upload functionality
- [ ] Advanced search and filtering
- [ ] Real-time notifications
- [ ] Portfolio management
- [ ] Review and rating system
