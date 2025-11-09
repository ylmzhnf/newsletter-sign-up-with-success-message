# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)


## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

**Desktop design**  
![Desktop design](./assets/images/desktop-design-screenshot.png)

**Desktop active & error states**  
![Desktop active & error states](./assets/images/active-states-screenshot.png)

**Desktop success message**  
![Desktop success](./assets/images/desktop-success-screenshot.png)

**Desktop success active message**  
![Desktop success](./assets/images/desktop-success-active-screenshot.png)

### Links

- Solution URL: [View Project on GitHub](https://github.com/ylmzhnf/newsletter-sign-up-with-success-message)
- Live Site URL: [View Live Site](https://ylmzhnf.github.io/newsletter-sign-up-with-success-message/)
## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Vanilla JavaScript for form validation and UI transitions  

### What I learned

Gained a thorough understanding of controlling the **form validation** process and managing both input styles and error messages for success and failure states.  
* Practiced using **Regex** for email format validation (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) effectively.  
* Implemented page transition simulation between subscription and success message using helper classes like `classList.add('hidden')` and `classList.add('display')`.


## Author

- Frontend Mentor - [@ylmzhnf](https://www.frontendmentor.io/profile/ylmzhnf)
