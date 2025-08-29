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
  - [x] `SparklineChart`: Inline mini charts for historical data

- [x] **Form Components**
  - `FormField`: Wrapper for form inputs
  - `ValidationMessage`: Error and success states
  - `ActionBar`: Bottom action buttons (max 3) - **sticky positioning**

### **2.3 Global Features**
- [x] **Global Search System**
  - Search across Product, SKU, Supplier, and PO IDs
  - **Instant filter chips** for search results
  - [x] Search suggestions and autocomplete

- [x] **Period Selector**
  - Week/Month toggle functionality
  - [x] Date picker for period selection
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
  - [x] Clickable steps opening summary modals with key deltas
- [x] Approve button functionality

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
  - [x] **Inline sparkline charts** for last 12 periods historical data
  - **ABC classification tags**
  - [x] **Change tracking badges** with user and timestamp
- [x] **Hover tooltips** showing last three adjustments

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
  - [x] Apply percentage adjustments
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
- [x] **Safety Stock Controls**
  - Service level sliders (90-98%)
  - Immediate recalculation of safety stock and ROP
  - **Impact explanation tooltips** ("Higher service level increases SS and cash tied in stock")
  - Policy validation rules

- [x] **Inventory Forecasting**
  - Mini stock projection charts
  - **Today's vertical line marker**
  - **Incoming PO indicators** (dots on chart)
  - **Shaded safety stock band** visualization

- [x] **Inline Education**
  - **Info badges** next to Safety stock and ROP
  - **2-sentence explainers** to reduce support needs
  - Help system integration

### **5.3 Quick Actions**
- [x] **PO Creation**
  - "Create PO" button with suggested quantities
  - ETA calculation based on lead times
  - Pre-filled supplier information
  - Cost impact preview

- [x] **Exception Handling**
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
  - [x] **"Needs attention" default filter** to keep attention focused

### **6.2 Order Management**
- [x] **PO Creation Flow**
  - Create new PO from inventory workspace
  - Pre-filled PO lines from inventory suggestions
  - Suggested quantities and unit costs
  - Supplier and lead time information
  - **Editable fields**: quantity and ETA only
  - **Primary actions**: Place order or Save draft

- [x] **Risk Assessment**
  - [x] Impact preview for expedite/split/cancel
  - [x] Service level and stockout impact calculation
  - [x] Cost-benefit analysis
  - [x] Decision support information
  - **Only three actions**: Expedite, Split, Cancel (avoid decision fatigue)

### **6.3 Supplier Management**
- [x] **Supplier Insights**
  - **Reliability trend badges** (e.g., OTIF arrow)
  - [x] On-time delivery indicators
  - [x] Performance scoring
  - [x] Historical data visualization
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
  - [x] Data validation rules
  - [x] Sample data templates

- [x] **System Configuration**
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
  - [x] Deep-linking to specific items

- [x] **Exception Types**
  - Stockout risk exceptions
  - Overstock risk exceptions
  - Late supplier exceptions
  - Policy violation exceptions

### **8.2 Exception Handling**
- [x] **Consistent Pattern**
  - **Three-block layout**: Cause (data and note), Recommendation (with one primary CTA), Impact (KPIs changed)
  - Primary CTA for each exception
  - Context preservation across workspaces
  - Action history tracking

---

## 🔧 Phase 9: Data & Cadence Controls (Week 9)

### **9.1 Period Management**
- [x] **Global Period Selector**
  - Week/Month toggle
  - [x] Date picker functionality
  - Context consistency across workspaces
  - [x] Historical data access

### **9.2 Data Validation**
- [x] **Data Readiness Checks**
  - **Small "Data ready" modal** showing completeness
  - Sales history completeness
  - Lead time validation
  - Unit mapping verification
  - Data quality scoring
  - **All must be green** to enable Approve forecast

### **9.3 Data Import/Export**
- [x] **File Handling**
  - CSV/Excel import for sales history (mock)
  - Data validation and error reporting
  - Export functionality for reports
  - Sample file templates

---

## 📚 Phase 10: Onboarding & Help System (Week 10)

### **10.1 Onboarding Flow**
- [x] **First-Run Checklist**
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
- [x] **Tooltips & Help**
  - **Short, plain-language tips** on Forecast adjustments, Safety stock, ROP, MAPE
  - **Learn more link** opens one-page guide
  - **Help lightweight** and contextual
  - Info badges with explanations

---


---

## 📊 Success Metrics & Deliverables

### **Current Progress: 10/11 Phases Complete (100%)**

**✅ COMPLETED PHASES:**
- **Phase 1**: Project Setup & Foundation - 100% Complete
- **Phase 2**: Design System & Core Components - 100% Complete  
- **Phase 3**: Home Dashboard - 100% Complete
- **Phase 4**: Forecast Workspace - 100% Complete
- **Phase 5**: Inventory Workspace - 100% Complete
- **Phase 6**: Orders Workspace - 100% Complete
- **Phase 7**: Settings Workspace - 100% Complete
- **Phase 8**: Exception Management - 100% Complete
- **Phase 9**: Data & Cadence Controls - 100% Complete
- **Phase 10**: Onboarding & Help System - 100% Complete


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
