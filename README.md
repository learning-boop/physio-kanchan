# Physio Kanchan website

A single-page static site. Everything, including photos and the body font, is inside `index.html`. There is no build step.

## Edit clinic details

Open `index.html` and find `const CLINIC = {`. Fill in the name, qualifications, registration, phone, email, address, hours and prices. Empty fields show as dashed "Add ..." blanks. The booking form needs a phone number (WhatsApp) or an email to work.

Add real patient reviews to `REVIEWS`. The reviews section stays hidden while it is empty.

## Preview

```
python -m http.server 5173
```

Then open http://localhost:5173.
