# StayEase – Hotel Booking Website

StayEase is a combined hotel website project developed as part of the SpireX Foundation internship. It brings together the homepage, hotel listing, hotel details, account pages, and contact information in one integrated website.

## Team Contributions

- **Kuldeep:** Homepage and Navigation
- **Gautam:** About Us and Contact Page
- **Tushar:** Hotel Listing and Search
- **Barira:** Hotel Details Page
- **Sanchita:** Login and Register Page
- **Sudharsan:** Expenditure Calculator
- **Yamini:** Booking Form
- **Amarah:** User Profile and Previous Bookings

## Project Structure

The combined project uses three main files in the root of the shared GitHub repository:

```text
StayEase/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Main Features

### 1. Homepage and Navigation
- Integrated homepage layout.
- Navigation between website sections.
- Links to hotels, About Us, Contact, and account pages.

### 2. Hotel Listing and Search
- Displays information for 8 hotels.
- Hotel search and filtering.
- Price sorting.
- Hotel prices displayed in each hotel's own currency.
- Price sorting is performed separately for INR and PKR hotels.

### 3. Hotel Details Page
- Opens hotel details in the same page when users click **View Details**.
- Displays hotel information, facilities, images, and available rooms.
- Allows visitors to select a room.

### 4. Expenditure Calculator
- Calculates estimated accommodation and additional expenses.
- Uses sample food, service, and tax rates.
- Supports INR and PKR.
- Saves demo estimates in the visitor's browser using localStorage.
- Estimates are not confirmed hotel bookings.

### 5. Login and Register
- Login and registration forms open within the same page.
- Includes basic browser-side form validation.
- Real user authentication requires a backend.

### 6. About Us and Contact
- Includes the About Us section.
- Includes a contact form.
- Contact messages are stored in browser localStorage.
- Messages are not sent to email or a server.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser localStorage

## How to Run the Project

1. Download or clone the shared GitHub repository.
2. Open the project folder.
3. Open `index.html` in a web browser, or use the VS Code Live Server extension.
4. Explore the homepage, hotel listings, hotel details, calculator, login/register, and contact sections.

## Important Notes

- The website currently runs as a single-page application using `index.html`, `style.css`, and `script.js`.
- Hotel data for all 8 hotels is maintained in one array in `script.js`.
- The expenditure calculator uses sample rates and provides estimates only.
- Contact messages are stored locally in the visitor's browser.
- Login and registration are frontend demonstrations and do not provide real authentication.
- A backend and database would be required for actual bookings, secure authentication, and server-side message storage.

## Project Purpose

The purpose of StayEase is to demonstrate frontend web development skills through a collaborative hotel website project, combining multiple team members' contributions into one integrated application.
## Booking Form, Login and Storage Keys

- Booking form (`#booking`) validates name, email, phone, guests, hotel, room and dates, calculates nights and total price, shows a confirmation and saves to `stayease_bookings`.
- Register/Login/Logout use `stayease_users` and `stayease_currentUser` (demo only, Local Storage is not secure authentication).
- Contact messages are saved in `stayease_contactMessages`.
- Booking History shows confirmed bookings of the logged-in user plus saved estimates (`stayease_history`).

## Website Structure

```text
STAYEASE
   |
HOME PAGE
   |
NAVIGATION
   |
   +--> Hotel Listing --> Login / Register --> User Profile --> Previous Bookings --> Contact Us
   |
   +--> Hotel Details --> Booking Form --> Price Calculator
   |
   +--> About Us
```

Final single-page section order (with IDs):
Home `#home` > Hotel Listing `#hotels` > Hotel Details `#hotelDetails` (opens from "View Details") > Booking Form `#booking` > Price Calculator `#calculator` > About Us `#about` > Login / Register `#login` (alias `#account`) > User Profile `#profileSection` (alias `#profile`) > Previous Bookings `#bookingHistorySection` > Contact Us `#contact`.

The Hotel Details page also has its own expenditure estimate (room, food, service and tax) that is saved as an estimate in the booking history.
