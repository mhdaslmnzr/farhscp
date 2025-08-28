# SMB Supply Chain Planning - Frontend Mockup

## 📋 Project Overview

A **frontend-only mockup** of a minimalist, high-performance web application designed specifically for Small and Medium Businesses (SMBs) to manage their supply chain planning operations. This is a **working UI prototype** with mock data that demonstrates the three core workspaces: **Forecast**, **Inventory**, and **Orders**, plus **Settings**, with a streamlined interface that reduces cognitive load while maintaining powerful functionality.

## 🎯 Project Scope

**This is a FRONTEND MOCKUP project only:**
- ✅ **Frontend UI Components** - Complete working interface
- ✅ **Mock Data & State Management** - Simulated data and interactions
- ✅ **Responsive Design** - Mobile and desktop layouts
- ✅ **Interactive Elements** - Clickable components and workflows
- ✅ **Onboarding & Help System** - First-run experience and tooltips
- ❌ **Backend API** - Not included (mock data only)
- ❌ **Database** - Not included (local state only)
- ❌ **Authentication** - Not included (demo mode only)

## 🎯 Target Users

- **Small to Medium Businesses** with limited IT resources
- **Supply Chain Managers** and **Operations Teams**
- **Warehouse Managers** requiring mobile access
- **Business Owners** needing quick supply chain insights
- **Stakeholders** reviewing the application concept

## ✨ Key Features (Frontend Mockup)

### 🏠 **Home Dashboard**
- **KPI Strip**: Service level, Stockouts, Forecast accuracy (MAPE), Days of cover, Cash in stock
- **Exception Cards**: Stockout risk, Overstock risk, Late supplier alerts
- **Planning Cadence**: Visual status tracking for Data ready, Forecast approved, Supply committed
- **This Month Panel**: Compact timeline with due dates and owners for forecast approval and supply commitment
- **Interactive Elements**: Clickable cards, status toggles, navigation, summary modals

### 📊 **Forecast Workspace**
- **Smart Grid View**: Product × Location × Period with historical sparklines
- **Row Anatomy**: Inline thumbnail charts, ABC classification tags, change tracking badges with timestamps
- **Confidence Indicators**: Visual bands around forecasts with adjustment tracking
- **Filters & Chips**: Category, Location, ABC, Exceptions, Promotion flags pinned above grid
- **Light Modeling**: Auto method selection with simple baseline vs. adjusted toggles
- **Bulk Actions**: Copy last period, distribute evenly, apply percentage changes
- **Working UI**: Editable cells, sliders, dropdowns, action buttons, insights drawer with tabs

### 📦 **Inventory Workspace**
- **Policy Management**: Safety stock, reorder points, days of cover calculations
- **Visual Forecasting**: Stock projections with safety stock bands, today's marker, incoming PO indicators
- **Exception Handling**: Under/over policy indicators with quick actions
- **Service Level Controls**: Adjustable service levels (90-98%) with immediate impact calculation
- **Inline Education**: Info badges with 2-sentence explainers for Safety stock and ROP
- **Interactive Components**: Sliders, charts, action buttons, status indicators

### 🚚 **Orders Workspace**
- **PO Management**: Create, track, and manage purchase orders
- **Risk Assessment**: Impact analysis for expedite/split/cancel decisions
- **Supplier Insights**: Reliability trend badges, OTIF indicators, performance scoring
- **Quick Actions**: Expedite, Split, Cancel with cost impact preview
- **Working Forms**: PO creation, editing, status updates, prefilled from inventory

### ⚙️ **Settings Workspace**
- **User Preferences**: Interface customization, notification settings
- **Data Management**: Import/export configurations, data validation rules
- **System Configuration**: Default values, business rules, workflow settings

### 🔍 **Global Features**
- **Global Search**: Product, SKU, Supplier, and PO ID search with instant filter chips
- **Period Selector**: Week/Month toggle with date picker for consistent context
- **Insights Drawer**: Right sliding panel with Summary, History (last 5 changes), and Notes tabs
- **Exception Worklist**: Unified view of all exceptions ranked by cost impact with deep-linking

## 🏗️ Frontend Architecture

### **Framework & Tools**
- **Framework**: React.js with TypeScript
- **State Management**: React Context API + useReducer (local state)
- **Styling**: CSS Modules or Styled Components
- **Charts**: Recharts for sparklines and visualizations
- **Grid System**: React Table or custom virtualized grid
- **Responsive Design**: CSS Grid + Flexbox with mobile-first approach

### **Key Components**
- **Virtualized Grid**: High-performance data display with sticky headers and resizable columns
- **Insights Drawer**: Sliding right panel with tabbed interface for detailed views and actions
- **Exception Engine**: Automated ranking and prioritization system (mock)
- **Forecasting Engine**: Statistical modeling with business rule integration (mock)
- **Global Search**: Intelligent search with filter chip suggestions

## 🎨 Design Philosophy

### **Minimalist Principles**
- **High Contrast**: Accessible color ratios for warehouse environments
- **Consistent Patterns**: Grid-plus-drawer across all workspaces
- **Limited Actions**: Maximum 3 primary actions per screen
- **8-Point Grid**: Systematic spacing and alignment system
- **Large Click Targets**: Optimized for warehouse and mobile environments

### **User Experience**
- **Exception-Driven**: Focus on items requiring attention
- **Inline Education**: Tooltips and explainers for complex concepts
- **Mobile-First**: Responsive design for warehouse and field use
- **Quick Actions**: Streamlined workflows with minimal clicks
- **Onboarding Flow**: First-run checklist and sample data mode for new users

## 🚀 Getting Started

### **Prerequisites**
- Node.js 18+ and npm
- Git

### **Installation**
```bash
# Clone the repository
git clone [repository-url]
cd smb-supply-chain-frontend

# Install dependencies
npm install

# Start development server
npm start
```

### **Available Scripts**
```bash
npm start          # Start development server
npm run build      # Build for production
npm run test       # Run test suite
npm run lint       # Lint code
npm run storybook  # Launch component storybook (optional)
```

## 📁 Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── common/         # Buttons, inputs, cards, etc.
│   ├── layout/         # AppShell, Sidebar, Header, Drawer
│   └── workspace/      # Workspace-specific components
├── pages/              # Main workspace pages
├── hooks/              # Custom React hooks
├── data/               # Mock data and sample datasets
├── store/              # Local state management (Context)
├── types/              # TypeScript definitions
├── utils/              # Helper functions
├── onboarding/         # First-run experience components
├── help/               # Help system and tooltips
└── styles/             # Global styles and themes
```

## 🔧 Development

### **Mock Data Strategy**
- **Sample Datasets**: Realistic supply chain data for demonstration
- **Interactive State**: Local state management for all user interactions
- **Simulated Workflows**: Complete user journeys with mock data updates
- **Dynamic Content**: Charts, graphs, and visualizations with sample data
- **Onboarding Data**: Demo company with 10 SKUs for new users

### **Code Quality**
- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type safety
- **React Testing Library** for component testing

## 📚 Documentation

- [Component Library](./docs/components.md)
- [Mock Data Structure](./docs/mock-data.md)
- [Design System](./docs/design-system.md)
- [Component Stories](./docs/stories.md)
- [Onboarding Flow](./docs/onboarding.md)
- [Help System](./docs/help-system.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔗 References

This project is based on industry best practices and research from:
- Supply Chain Management best practices
- Minimalist UI/UX design principles
- SMB operational requirements
- Warehouse and mobile accessibility standards

---

**This is a FRONTEND MOCKUP demonstrating the SMB Supply Chain Planning application concept. All data is simulated and interactions are for demonstration purposes only.**
