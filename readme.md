# Mini Product Dashboard

A modern, responsive product dashboard built with React and Vite that fetches and displays products from the FakeStore API with advanced filtering and search capabilities.

## Features

### Core Functionality
- *Product Display*: Grid layout showcasing products with images, titles, prices, and ratings
- *Search*: Real-time search functionality to filter products by name/title
- *Category Filter*: Filter products by category (electronics, jewelery, men's clothing, women's clothing)
- *Price Sorting*: Sort products by price (Low to High / High to Low)
- *Responsive Design*: Fully responsive layout optimized for desktop, tablet, and mobile devices
- *Product Details Modal*: Click any product to view full details in a beautiful modal popup

### Bonus Features
- *Dark/Light Theme*: Toggle between dark and light modes with smooth transitions
- *Favorites System*: Add products to favorites with localStorage persistence
- *Loading States*: Elegant loading spinner while fetching data
- *Error Handling*: Proper error messages for failed API requests
- *Smooth Animations*: Hover effects, modal transitions, and micro-interactions
- *Rating Display*: Shows product ratings with review counts

## Tech Stack

- *React 18.3.1* - Frontend library
- *Vite 5.4.2* - Build tool and dev server
- *CSS3* - Styling with Flexbox and Grid
- *FakeStore API* - Product data source

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
bash
git clone <repository-url>
cd project


2. Install dependencies
bash
npm install


3. Start the development server
bash
npm run dev


4. Open your browser and navigate to

http://localhost:5173










## API Reference

This project uses the [FakeStore API](https://fakestoreapi.com/)

*Endpoint Used:*

GET https://fakestoreapi.com/products


*Response Format:*
json
{
  "id": 1,
  "title": "Product Name",
  "price": 109.95,
  "description": "Product description...",
  "category": "electronics",
  "image": "https://...",
  "rating": {
    "rate": 3.9,
    "count": 120
  }
}



## Future Enhancements

- Pagination for large product sets
- Advanced filtering (price range, rating)
- Product comparison feature
- Shopping cart functionality
- User authentication
- Product reviews and comments

