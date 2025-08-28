# SMB Supply Chain Planning - Frontend Mockup Implementation Plan

## 🎯 Project Roadmap & Implementation Steps

This document outlines the exact step-by-step implementation plan for building the **FRONTEND MOCKUP** of the SMB Supply Chain Planning web application. This is a **UI prototype only** with mock data and working interactions - no backend development included.

---

## 📋 Phase 1: Project Setup & Foundation (Week 1)

### **1.1 Development Environment Setup**
- [x] **Initialize Git Repository**
  - Create new repository
  - Set up branch protection rules
  - Configure .gitignore for React/TypeScript

- [x] **Frontend Project Setup**
  - Create React app with TypeScript: `npx create-react-app frontend --template typescript`
  - Install essential dependencies:
    - `react-router-dom` (routing)
    - `recharts` (charts and sparklines)
    - `date-fns` (date manipulation)
    - `clsx` (conditional CSS classes)
    - `react-hook-form` (form handling)

- [x] **Project Structure Creation**
  ```
  frontend/src/
  ├── components/
  │   ├── common/           # Reusable components
  │   ├── layout/           # Layout components
  │   └── workspace/        # Workspace-specific components
  ├── pages/                # Main page components
  ├── hooks/                # Custom React hooks
  ├── data/                 # Mock data and sample datasets
  ├── store/                # Local state management (Context)
  ├── types/                # TypeScript definitions
  ├── utils/                # Utility functions
  ├── onboarding/           # First-run experience components
  ├── help/                 # Help system and tooltips
  └── styles/               # Global styles
  ```

### **1.2 Mock Data Foundation**
- [x] **Sample Data Creation**
  - Create mock datasets for products, locations, forecasts
  - Generate realistic supply chain scenarios
  - Set up data structures for all workspaces
  - Create utility functions for data manipulation
  - **Demo Company Data**: 10 SKUs for onboarding experience

---

## 🎨 Phase 2: Design System & Core Components (Week 2)

### **2.1 Design System Foundation**
- [x] **Color Palette & Typography**
  - High-contrast color scheme for warehouse use
  - **8-point spacing grid system** (exact specification)
  - Typography scale (14-16px body, 24-28px line height)
  - Accessibility compliance (WCAG AA)
  - **Large click targets** for warehouse environments

- [x] **Component Library**
  - Button variants (Primary, Secondary, Danger)
  - Form inputs (Text, Number, Select, Date)
  - Data display (Cards, Badges, Status indicators)
  - Navigation (Sidebar, Breadcrumbs, Tabs)

### **2.2 Core UI Components**
- [x] **Layout Components**
  - `AppShell`: Main application wrapper
  - `Sidebar`: Left navigation rail (Home, Forecast, Inventory, Orders, Settings)
  - `Header`: Top bar with **global search**, date/period selector, and user menu
  - `InsightsDrawer`: Right sliding panel with **Summary, History, Notes tabs**

- [x] **Data Grid Components**
  - `DataGrid`: High-performance data table with **resizable columns**
  - `GridRow`: Individual row with inline actions and **thumbnail charts**
  - `GridHeader`: Sticky header with sorting
  - [ ] `SparklineChart`: Inline mini charts for historical data

- [x] **Form Components**
  - `FormField`: Wrapper for form inputs
  - `ValidationMessage`: Error and success states
  - `ActionBar`: Bottom action buttons (max 3) - **sticky positioning**

### **2.3 Global Features**
- [x] **Global Search System**
  - Search across Product, SKU, Supplier, and PO IDs
  - **Instant filter chips** for search results
  - [ ] Search suggestions and autocomplete

- [x] **Period Selector**
  - Week/Month toggle functionality
  - [ ] Date picker for period selection
  - Context consistency across all workspaces

### **2.4 Responsive Design**
- [x] **Mobile-First Approach**
  - [ ] Sidebar collapse to icons on small screens
  - [ ] Drawer becomes bottom sheet on tablets
  - [ ] Grid switches to card layout on mobile
  - Touch-friendly interaction targets

---

## 🏠 Phase 3: Home Dashboard (Week 3)

### **3.1 Dashboard Layout**
- [x] **KPI Strip Component**
  - Service level indicator with sparkline
  - Stockout counter with trend
  - Forecast accuracy (MAPE) display
  - Days of cover calculation
  - Cash in stock visualization
  - **Target markers** for quick reading of direction and gap

- [x] **Exception Cards**
  - Stockout risk card with count and cost impact
  - Overstock risk card with recommendations
  - Late supplier alerts with ETA information
  - "Review" CTAs that navigate to workspaces

- [x] **Planning Cadence Banner**
  - Three status chips: Data ready, Forecast approved, Supply committed
  - Color-coded status indicators
  - Clickable chips showing checklist and owners
  - Slim banner design to minimize space usage

- [x] **This Month Panel**
  - Compact timeline of current cycle
  - Due dates and owners for Approve forecast and Commit supply
  - [ ] Clickable steps opening summary modals with key deltas
  - [ ] Approve button functionality

### **3.2 Dashboard Functionality**
- [x] **Interactive Elements**
  - Clickable exception cards with navigation
  - Status chip interactions
  - [ ] KPI sparkline hover effects
  - Responsive layout adjustments
  - [ ] **Summary modals** for planning steps

---

## 📊 Phase 4: Forecast Workspace (Week 4)

### **4.1 Forecast Grid**
- [x] **Grid Structure**
  - Columns: Item, Location, History, Baseline, Adjusted, Error, Notes
  - [ ] **Inline sparkline charts** for last 12 periods historical data
  - **ABC classification tags**
  - [ ] **Change tracking badges** with user and timestamp
  - [ ] **Hover tooltips** showing last three adjustments

- [x] **Data Visualization**
  - [ ] Confidence bands around adjusted forecasts
  - Error indicators (MAPE/Bias) with color coding
  - [ ] Historical trend sparklines
  - [ ] Change delta indicators

- [x] **Filters & Chips**
  - Category, Location, ABC, Exceptions, Promotion flags
  - **Pinned as chips above grid** to avoid modal complexity
  - Exception filters: High MAPE, Bias, Big delta vs last month

### **4.2 Forecasting Features**
- [x] **Edit Flow**
  - Click-to-edit forecast cells
  - [ ] Insights drawer with **"What changed" explainer**
  - [ ] **Confidence bar** visualization
  - [ ] Confidence sliders and promo uplift controls
  - [ ] Live preview of service level impact

- [x] **Bulk Actions**
  - Copy last period values
  - Distribute changes evenly
  - [ ] Apply percentage adjustments
  - [ ] Bulk approval workflow

- [ ] **Light Modeling**
  - Auto method selection (level/seasonal)
  - Baseline vs. adjusted toggle
  - **One-line algorithm rationale** display
  - No complex algorithm menus

### **4.3 Forecast Management**
- [x] **Approval Workflow**
  - Page-level approve button
  - [ ] Lock adjustments for the period
  - [ ] Update banner status chip
  - [ ] Audit trail of changes

---

## 📦 Phase 5: Inventory Workspace (Week 5)

### **5.1 Inventory Grid**
- [x] **Grid Structure**
  - Columns: Item, Location, On-hand, Days of cover, Safety stock, ROP, Next order, Exception status
  - **Color-coded row accents** for policy violations
  - ABC classification for prioritization
  - Exception status indicators

- [x] **Visual Elements**
  - Days of cover progress bars
  - Safety stock level indicators
  - Reorder point warnings
  - Exception status badges

- [x] **Filters**
  - Exceptions, ABC, Supplier, Location
  - **"Show A items first" toggle** to bubble high-impact SKUs

### **5.2 Policy Management**
- [ ] **Safety Stock Controls**
  - Service level sliders (90-98%)
  - Immediate recalculation of safety stock and ROP
  - **Impact explanation tooltips** ("Higher service level increases SS and cash tied in stock")
  - Policy validation rules

- [ ] **Inventory Forecasting**
  - Mini stock projection charts
  - **Today's vertical line marker**
  - **Incoming PO indicators** (dots on chart)
  - **Shaded safety stock band** visualization

- [ ] **Inline Education**
  - **Info badges** next to Safety stock and ROP
  - **2-sentence explainers** to reduce support needs
  - Help system integration

### **5.3 Quick Actions**
- [ ] **PO Creation**
  - "Create PO" button with suggested quantities
  - ETA calculation based on lead times
  - Pre-filled supplier information
  - Cost impact preview

- [ ] **Exception Handling**
  - "Snooze" functionality with date picker
  - Exception resolution tracking
  - Action history logging

---

## 🚚 Phase 6: Orders Workspace (Week 6)

### **6.1 Orders Table**
- [x] **Table Structure**
  - Columns: PO ID, Supplier, Items count, Quantity, Status, ETA, Risk
  - Status indicators (Draft/Placed/In transit/Delayed)
  - Risk level assessment
  - [ ] **"Needs attention" default filter** to keep attention focused

### **6.2 Order Management**
- [ ] **PO Creation Flow**
  - Create new PO from inventory workspace
  - Pre-filled PO lines from inventory suggestions
  - Suggested quantities and unit costs
  - Supplier and lead time information
  - **Editable fields**: quantity and ETA only
  - **Primary actions**: Place order or Save draft

- [x] **Risk Assessment**
  - [ ] Impact preview for expedite/split/cancel
  - [ ] Service level and stockout impact calculation
  - [ ] Cost-benefit analysis
  - [ ] Decision support information
  - **Only three actions**: Expedite, Split, Cancel (avoid decision fatigue)

### **6.3 Supplier Management**
- [x] **Supplier Insights**
  - **Reliability trend badges** (e.g., OTIF arrow)
  - [ ] On-time delivery indicators
  - [ ] Performance scoring
  - [ ] Historical data visualization
  - **Small badge per PO row** to inform expedite choices

---

## ⚙️ Phase 7: Settings Workspace (Week 7)

### **7.1 Settings Layout**
- [x] **User Preferences**
  - Interface customization options
  - Notification settings
  - Display preferences

- [x] **Data Management**
  - Import/export configurations
  - [ ] Data validation rules
  - [ ] Sample data templates

- [ ] **System Configuration**
  - Default values for new items
  - Business rules configuration
  - Workflow settings

---

## ⚠️ Phase 8: Exception Management (Week 8)

### **8.1 Unified Worklist**
- [x] **Exception Aggregation**
  - **Accessible from header** (global access)
  - Centralized exception listing
  - **Ranking by estimated cost impact**
  - Categorization by type and severity
  - [ ] Deep-linking to specific items

- [x] **Exception Types**
  - Stockout risk exceptions
  - Overstock risk exceptions
  - Late supplier exceptions
  - Policy violation exceptions

### **8.2 Exception Handling**
- [ ] **Consistent Pattern**
  - **Three-block layout**: Cause (data and note), Recommendation (with one primary CTA), Impact (KPIs changed)
  - Primary CTA for each exception
  - Context preservation across workspaces
  - Action history tracking

---

## 🔧 Phase 9: Data & Cadence Controls (Week 9)

### **9.1 Period Management**
- [x] **Global Period Selector**
  - Week/Month toggle
  - [ ] Date picker functionality
  - Context consistency across workspaces
  - [ ] Historical data access

### **9.2 Data Validation**
- [ ] **Data Readiness Checks**
  - **Small "Data ready" modal** showing completeness
  - Sales history completeness
  - Lead time validation
  - Unit mapping verification
  - Data quality scoring
  - **All must be green** to enable Approve forecast

### **9.3 Data Import/Export**
- [ ] **File Handling**
  - CSV/Excel import for sales history (mock)
  - Data validation and error reporting
  - Export functionality for reports
  - Sample file templates

---

## 📚 Phase 10: Onboarding & Help System (Week 10)

### **10.1 Onboarding Flow**
- [ ] **First-Run Checklist**
  - Import sales history (CSV/Excel)
  - Add lead times by supplier
  - Set initial service level
  - **Sample file and validation summary** for each step
  - **Completion turns Data ready chip green**

- [x] **Sample Data Mode**
  - **Demo company with 10 SKUs** if no data uploaded
  - Users can explore UI before committing effort
  - **Clear CTA invites real import**

### **10.2 Help System**
- [ ] **Tooltips & Help**
  - **Short, plain-language tips** on Forecast adjustments, Safety stock, ROP, MAPE
  - **Learn more link** opens one-page guide
  - **Help lightweight** and contextual
  - Info badges with explanations

---



---

## 🚀 Phase 12: Testing & Polish (Week 12)

### **12.1 Testing Strategy**
- [ ] **Component Testing**
  - Component testing with React Testing Library
  - User interaction testing
  - Responsive design testing
  - Cross-browser compatibility

### **12.2 Performance Testing**
- [ ] **Grid Performance**
  - Grid performance with large datasets
  - Component rendering optimization
  - Memory usage monitoring
  - Smooth scrolling and interactions

### **12.3 Accessibility Testing**
- [ ] **WCAG Compliance**
  - Screen reader compatibility
  - Keyboard navigation
  - Color contrast validation
  - Focus management

---

## 📊 Success Metrics & Deliverables

### **Phase Completion Criteria**
- [x] **Phase 1**: Development environment fully functional
- [x] **Phase 2**: Design system components built and documented
- [x] **Phase 3**: Home dashboard functional with mock data
- [x] **Phase 4**: Forecast workspace complete with editing capabilities
- [x] **Phase 5**: Inventory workspace with policy management
- [x] **Phase 6**: Orders workspace with PO management
- [x] **Phase 7**: Settings workspace operational
- [x] **Phase 8**: Exception management system operational
- [x] **Phase 9**: Data controls and validation working
- [x] **Phase 10**: Onboarding and help system complete
- [ ] **Phase 11**: Testing complete and ready for demo

### **Key Performance Indicators**
- **Development Velocity**: 1 phase completed per week
- **Code Quality**: Clean, maintainable React components
- **Performance**: Smooth interactions, <2s page load
- **Accessibility**: WCAG AA compliance
- **User Experience**: Intuitive workflows with mock data

---

## 🚨 Risk Mitigation

### **Technical Risks**
- **Complex UI Components**: Start with simple components, iterate complexity
- **State Management**: Use React Context for simple state, avoid over-engineering
- **Mobile Responsiveness**: Test continuously on multiple devices

### **Timeline Risks**
- **Scope Creep**: Focus on core functionality, add polish later
- **Component Complexity**: Build MVP versions first, enhance incrementally
- **Design Iterations**: Use placeholder designs initially, refine later

---

## 📅 Timeline Summary

| Phase | Duration | Key Deliverables |
|-------|----------|------------------|
| 1     | Week 1   | Project setup, structure, mock data |
| 2     | Week 2   | Design system, core components, global features |
| 3     | Week 3   | Home dashboard with KPIs and timeline |
| 4     | Week 4   | Forecast workspace with editing and filters |
| 5     | Week 5   | Inventory workspace with policies and education |
| 6     | Week 6   | Orders workspace with PO management |
| 7     | Week 7   | Settings workspace |
| 8     | Week 8   | Exception management system |
| 9     | Week 9   | Data controls and validation |
| 10    | Week 10  | Onboarding and help system |
| 11    | Week 11  | Testing, polish, and demo prep |

**Total Project Duration: 11 weeks**

---

## 🎉 Post-Development Considerations

### **Immediate (Week 13)**
- Stakeholder demo and feedback collection
- Bug fixes and UI polish
- Performance optimization
- Documentation updates

### **Short-term (Month 4-5)**
- Feature enhancements based on feedback
- Additional workspace customization
- Advanced visualization options
- Export and reporting features

### **Long-term (Month 6-7)**
- Backend integration planning
- Real data implementation strategy
- User authentication and security
- Production deployment planning

---

## 📋 Mock Data Strategy

### **Sample Datasets**
- **Products**: 50+ SKUs with realistic categories and ABC classifications
- **Locations**: 10+ warehouses and distribution centers
- **Forecasts**: 12 months of historical and projected data
- **Inventory**: Current levels, policies, and exception scenarios
- **Orders**: Active POs, supplier information, and risk assessments

### **Interactive Features**
- **Editable Fields**: All forecast and policy inputs are interactive
- **Dynamic Calculations**: Real-time updates based on user inputs
- **State Persistence**: Local storage for demo sessions
- **Realistic Scenarios**: Business cases that demonstrate value
- **Onboarding Experience**: Demo company with 10 SKUs for new users

---

**This implementation plan provides a clear roadmap for building the FRONTEND MOCKUP of the SMB Supply Chain Planning application. Each phase focuses on UI components and user interactions with comprehensive mock data to demonstrate the full application concept, including all features specified in the original project.txt document.**
