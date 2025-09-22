# Restaurant Bot Dashboard

A comprehensive React dashboard for managing restaurant AI bot operations, analytics, and costs.

## Features

### 📊 Analytics Module
- **Sales & Revenue Trends**: Track orders and revenue by time periods
- **Customer Insights**: Analyze customer behavior and retention
- **Product Performance**: Monitor best-selling and low-performing dishes
- **Order Behavior**: View order patterns and timing
- **Business Growth**: Track growth metrics and trends

### ⚙️ Settings Module
- **User Management**: Add, edit, and delete users
- **Role-based Access**: Super Admin and Admin roles
- **Access Control**: Manage permissions and authentication

### 🍽️ Menu Management Module
- **CRUD Operations**: Add, update, and delete menu items
- **Real-time Sync**: Instant updates to the bot
- **Availability Control**: Toggle dish availability
- **Category Management**: Organize dishes by categories

### 💰 Cost Tracking Module
- **AI Token Costs**: Monitor GPT/AI usage and costs
- **Server Costs**: Track infrastructure expenses
- **Module Breakdown**: Attribute costs by feature
- **Cost Analytics**: Detailed cost reports and trends

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```

## Tech Stack

- **React 18**: Frontend framework
- **React Router**: Navigation
- **Recharts**: Data visualization
- **Tailwind CSS**: Styling
- **Lucide React**: Icons

## Project Structure

```
src/
├── components/
│   └── Layout.js          # Main layout with sidebar
├── pages/
│   ├── Analytics.js       # Analytics dashboard
│   ├── Settings.js        # User management
│   ├── MenuManagement.js  # Menu CRUD operations
│   └── CostTracking.js    # Cost monitoring
├── App.js                 # Main app component
└── index.js              # Entry point
```

## Usage

1. **Analytics**: View comprehensive business metrics and trends
2. **Settings**: Manage users and their access levels
3. **Menu**: Add, edit, or remove menu items with real-time bot sync
4. **Costs**: Monitor AI usage costs and server expenses

## Development

To extend the dashboard:

1. Add new components in `src/components/`
2. Create new pages in `src/pages/`
3. Update routing in `App.js`
4. Add navigation items in `Layout.js`

## License

MIT License