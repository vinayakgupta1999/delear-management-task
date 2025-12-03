# Dealer Dashboard UI

A comprehensive and responsive React-based dealer management dashboard built with Vite. This application provides a complete solution for managing dealer information, including viewing, filtering, searching, paginating, and editing dealer details.

## Features

### Task A: Responsive Dashboard UI ✅
- **Navigation Sidebar**: Fixed left sidebar with menu navigation
- **Top Header**: Sticky header with date and user information
- **Main Content Area**: Responsive layout that adapts to all screen sizes
- **Dealer List Table**: Displays dealer information with columns:
  - Dealer Name
  - Location
  - Contact Person
  - Status (Active/Inactive/Pending)
  - Action Buttons

### Task B: Dealer Profile Form ✅
- **Form Fields**:
  - Dealer Name (required)
  - Address (required)
  - Email (required, with format validation)
  - Phone (required, with format validation)
  - Operating Hours (required)
  - Contact Person (optional)
  - Location (optional)

- **Form Features**:
  - Real-time error validation
  - Client-side form validation
  - Styled preview card showing submitted data
  - Success notification
  - Auto-clear form after submission

### Task C: Search & Pagination ✅
- **Search Functionality**:
  - Filter dealers by name or location in real-time
  - Search results automatically paginate
  - Results counter showing filtered items

- **Pagination**:
  - 10 records per page (configurable)
  - Previous/Next buttons
  - Current page indicator
  - Disabled buttons at boundaries

### Task D: Reusable Modal Component ✅
- **Modal Features**:
  - View Mode: Read-only dealer details display
  - Edit Mode: Full form for updating dealer information
  - Validation on save
  - Toggle between view and edit modes
  - Save confirmation with success message
  - Smooth animations and transitions

### Additional Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **State Management**: React Context API for global dealer state
- **Dashboard Overview**: Statistics cards showing dealer counts by status
- **Professional UI**: Modern design with gradient accents and smooth transitions

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx          # Navigation sidebar component
│   ├── Header.jsx           # Top header component
│   ├── Dashboard.jsx        # Dashboard overview with stats
│   ├── DealerList.jsx       # Dealer list with search, filter, pagination
│   ├── DealerForm.jsx       # Form to add new dealers
│   └── Modal.jsx            # Reusable modal for viewing/editing
├── contexts/
│   └── DealerContext.jsx    # Global state management
├── data/
│   └── mockData.js          # Mock dealer data
├── styles/
│   ├── Sidebar.css          # Sidebar styles
│   ├── Header.css           # Header styles
│   ├── Dashboard.css        # Dashboard styles
│   ├── DealerList.css       # Dealer list styles
│   ├── DealerForm.css       # Form styles
│   └── Modal.css            # Modal styles
├── utils/
│   └── validation.js        # Form validation utilities
├── App.jsx                  # Main app component
├── App.css                  # Global app styles
├── index.css                # Global styles
└── main.jsx                 # Entry point
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd dealer-dashboard

# Install dependencies
npm install
```

### Running the Application

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

The application will be available at `http://localhost:5173` (or the next available port if 5173 is in use).

## Usage Guide

### Navigation
- Use the sidebar to navigate between different sections
- Dashboard: Overview of dealer statistics
- Dealers: View and manage dealer list
- Add Dealer: Create new dealer records
- Settings: Configuration options

### Searching & Filtering
1. Go to the Dealers section
2. Use the search bar to find dealers by name or location
3. Use the Status filter dropdown to show only Active/Inactive/Pending dealers
4. Results automatically paginate (10 per page)

### Viewing Dealer Details
1. Click the "👁️" (eye) button in the Actions column
2. Modal opens in read-only view mode
3. Click "Edit Dealer" button to switch to edit mode

### Editing Dealer Information
1. Click the "✎" (edit) button in the Actions column
2. Or click "Edit Dealer" button in the view modal
3. Update any field (validation errors appear below fields)
4. Click "Save Changes" to update
5. Changes immediately reflect in the dealer list

### Adding New Dealers
1. Navigate to "Add Dealer" section
2. Fill in all required fields (marked with *)
3. Optional fields can be left empty
4. Click "Add Dealer" button
5. New dealer appears with "Pending" status
6. Preview card shows the submitted data

## Validation Rules

### Email
- Must be in valid email format (e.g., user@example.com)

### Phone
- Must contain at least 10 digits
- Accepts formats like: (555) 123-4567, 555-123-4567, 5551234567

### Required Fields
- Dealer Name
- Address
- Email
- Phone
- Operating Hours

## Responsive Breakpoints

### Desktop (1024px+)
- Full sidebar visible
- Multi-column table
- Optimal padding and spacing

### Tablet (768px - 1023px)
- Condensed sidebar
- 2-column stats grid
- Adjusted table spacing

### Mobile (480px - 767px)
- Horizontal scroll for some tables
- Single column layouts
- Touch-friendly buttons

### Small Mobile (<480px)
- Bottom navigation for menu
- Simplified table view
- Stack all elements vertically

## State Management

The application uses React Context API for global state management:

```javascript
{
  dealers: [],           // Array of all dealers
  selectedDealer: null,  // Currently selected dealer
  updateDealer(id, data) // Update dealer
  addDealer(newDealer)   // Add new dealer
  deleteDealer(id)       // Delete dealer
}
```

## Code Quality

- **Component Structure**: Modular, reusable components
- **State Management**: Centralized with Context API
- **Styling**: Organized CSS files with responsive design
- **Validation**: Comprehensive client-side validation
- **Error Handling**: User-friendly error messages
- **Accessibility**: Semantic HTML, proper labels

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- **React 19.2.0**: UI library
- **Vite**: Build tool and development server
- **CSS3**: Styling with modern features (Grid, Flexbox)
- **JavaScript ES6+**: Modern JavaScript features

## Performance Optimizations

- Memoized filtered dealer lists with `useMemo`
- Optimized re-renders with proper dependency arrays
- Efficient search and filtering algorithms
- CSS animations for smooth transitions

## Future Enhancements

- Backend API integration
- Authentication and authorization
- User preferences and settings
- Export to CSV/PDF
- Advanced analytics and reporting
- Real-time notifications
- Multi-user collaboration
- Data persistence with backend

## Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, contact: mytask@dealersautocenter.com

---

**Submission Details**
- Deadline: 2 days from assignment receipt
- Deliverables: GitHub repository, deployment link, screenshots
- Evaluation Criteria:
  - Code quality & state management
  - API integration & error handling
  - UI/UX design and responsiveness
  - Reusability of components
  - Documentation & clarity
