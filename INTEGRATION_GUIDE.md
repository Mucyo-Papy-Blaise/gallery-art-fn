# Art Gallery Frontend-Backend Integration Guide

## Overview

This document describes the complete integration between the frontend (art-gallery-website) and backend (NJtalents) APIs. The integration provides a seamless art marketplace experience with authentication, cart management, artwork browsing, and admin functionality.

## 🏗️ Architecture

### Backend (NJtalents)
- **Framework**: Node.js + Express + TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based with role-based access control
- **Port**: 5000 (default)

### Frontend (art-gallery-website)
- **Framework**: Next.js 14 + React + TypeScript
- **Styling**: TailwindCSS + Framer Motion
- **State Management**: React Context for authentication
- **Port**: 3000 (default)

## 🔗 API Integration Points

### 1. Authentication System

**Backend Endpoints:**
- `POST /api/auth/register` - User registration (buyers only)
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

**Frontend Integration:**
- `contexts/auth-context.tsx` - Manages authentication state
- `lib/api.ts` - API service with auth methods
- Automatic token handling and role-based redirects

**Key Features:**
- JWT token storage in localStorage
- Automatic token refresh on page load
- Role-based navigation (admin/artist/buyer)
- Protected route handling

### 2. Artwork Management

**Backend Endpoints:**
- `GET /api/art` - Get all available artworks
- `GET /api/art/search` - Search artworks with filters
- `GET /api/art/category/:category` - Get artworks by category
- `GET /api/art/:id` - Get artwork details
- `POST /api/art/:id/buy` - Purchase artwork

**Frontend Integration:**
- `components/user/gallery-section.tsx` - Homepage gallery
- `app/shop/page.tsx` - Shop with search and filters
- Real-time search with backend API
- Category filtering and price range filtering

**Key Features:**
- Responsive masonry layout
- Advanced search with multiple filters
- Image modal for enlarged view
- Add to cart functionality

### 3. Cart System

**Backend Endpoints:**
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add artwork to cart
- `DELETE /api/cart/remove/:artId` - Remove from cart
- `DELETE /api/cart/clear` - Clear entire cart
- `POST /api/cart/checkout` - Checkout and purchase

**Frontend Integration:**
- `app/cart/page.tsx` - Cart management page
- Real-time cart updates
- Checkout process with error handling

**Key Features:**
- Persistent cart across sessions
- Real-time price calculations
- Checkout with purchase confirmation
- Error handling for unavailable items

### 4. Artist Management

**Backend Endpoints:**
- `GET /api/public/artists` - Browse all artists
- `GET /api/public/artists/:id` - Get artist profile
- `GET /api/public/artists/:id/artworks` - Get artist's artworks

**Frontend Integration:**
- `components/user/popular-artists.tsx` - Artist showcase
- Artist profile pages (planned)
- Artist portfolio display

### 5. Admin System

**Backend Endpoints:**
- `GET /api/admin/stats` - System statistics
- `GET /api/admin/users` - User management
- `POST /api/admin/artists` - Create artists
- `POST /api/admin/art` - Create artworks
- `PUT /api/admin/art/:id` - Update artworks
- `DELETE /api/admin/art/:id` - Delete artworks

**Frontend Integration:**
- `app/(admin)/dashboard/page.tsx` - Admin dashboard
- `app/(admin)/artworks/page.tsx` - Artwork management
- `app/(admin)/artists/page.tsx` - Artist management
- `components/admin/` - Admin-specific components

## 🔧 Configuration

### Environment Setup

1. **Backend Configuration:**
   ```bash
   cd NJtalents
   npm install
   cp .env.example .env
   # Update .env with your MongoDB connection and JWT secret
   npm run create-admin  # Create first admin user
   npm run dev
   ```

2. **Frontend Configuration:**
   ```bash
   cd art-gallery-website
   npm install
   node setup-env.js  # Creates .env.local with default config
   npm run dev
   ```

### Environment Variables

**Backend (.env):**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/art-gallery
JWT_SECRET=your-secret-key
NODE_ENV=development
```

**Frontend (.env.local):**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=Art Gallery
NEXT_PUBLIC_APP_DESCRIPTION=Discover and collect beautiful artworks
```

## 🚀 Getting Started

### Quick Start

1. **Start Backend:**
   ```bash
   cd NJtalents
   npm install
   npm run dev
   ```

2. **Start Frontend:**
   ```bash
   cd art-gallery-website
   npm install
   node setup-env.js
   npm run dev
   ```

3. **Create Admin User:**
   ```bash
   cd NJtalents
   npm run create-admin
   ```

4. **Access Application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - API Documentation: http://localhost:5000/api-docs

## 🔄 Data Flow

### 1. User Authentication Flow
```
User Login → Frontend API Call → Backend Validation → JWT Token → Store in localStorage → Update Context → Redirect based on role
```

### 2. Artwork Browsing Flow
```
Page Load → API Call to /api/art → Backend Query MongoDB → Return Artworks → Frontend Display → User Interaction → Add to Cart
```

### 3. Cart Management Flow
```
Add to Cart → API Call to /api/cart/add → Backend Validation → Update Cart → Return Updated Cart → Frontend Update State
```

### 4. Purchase Flow
```
Checkout → API Call to /api/cart/checkout → Backend Process Purchase → Update Artwork Status → Clear Cart → Return Success → Frontend Update
```

## 🛡️ Security Features

### Authentication & Authorization
- JWT token-based authentication
- Role-based access control (admin/artist/buyer)
- Protected routes for admin functions
- Automatic token validation

### Data Validation
- Input validation on both frontend and backend
- SQL injection prevention (MongoDB)
- XSS protection with proper escaping
- CSRF protection with JWT tokens

### Error Handling
- Comprehensive error handling on both sides
- User-friendly error messages
- Graceful fallbacks for API failures
- Loading states and error states

## 📊 API Response Format

### Standard Response Format
```json
{
  "success": true,
  "data": {
    // Response data
  },
  "message": "Optional message"
}
```

### Error Response Format
```json
{
  "success": false,
  "error": "Error message",
  "message": "User-friendly message"
}
```

## 🔧 Troubleshooting

### Common Issues

1. **CORS Errors:**
   - Ensure backend CORS is configured for frontend domain
   - Check that API URL is correct in frontend

2. **Authentication Issues:**
   - Verify JWT secret is consistent
   - Check token expiration
   - Ensure proper role assignments

3. **Database Connection:**
   - Verify MongoDB is running
   - Check connection string in backend .env
   - Ensure database exists

4. **API Endpoint Issues:**
   - Verify backend is running on correct port
   - Check API routes are properly configured
   - Ensure request/response formats match

### Debug Mode

Enable debug logging:
```bash
# Backend
NODE_ENV=development npm run dev

# Frontend
NEXT_PUBLIC_DEBUG=true npm run dev
```

## 📈 Performance Optimizations

### Frontend
- Image optimization with Next.js Image component
- Lazy loading for gallery items
- Debounced search input
- Memoized components for performance

### Backend
- Database indexing for common queries
- Pagination for large datasets
- Caching for frequently accessed data
- Rate limiting for API protection

## 🔮 Future Enhancements

### Planned Features
- Real-time notifications
- Advanced search filters
- Artist portfolio pages
- Payment gateway integration
- Image upload functionality
- Social sharing features
- Analytics dashboard

### Technical Improvements
- WebSocket integration for real-time updates
- Redis caching for better performance
- CDN integration for image delivery
- Progressive Web App (PWA) features
- Mobile app development

## 📝 API Documentation

For complete API documentation, visit:
- Swagger UI: http://localhost:5000/api-docs
- Backend README: ../NJtalents/README.md

## 🤝 Contributing

1. Follow the existing code structure
2. Maintain API response format consistency
3. Add proper error handling
4. Include loading states for better UX
5. Test both frontend and backend integration
6. Update this documentation for new features

---

**Last Updated**: December 2024
**Version**: 1.0.0 