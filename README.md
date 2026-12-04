# Lab 5.2 new features

1. What change you want(ed) to make in your application

Add roles in my users. Users with 'admin' roles can create new employees and roles. Signed-in users (non-admin) can view both organization roles and employee directory. Guests (non signed-in users) can only view the organization roles.

2. What tool or tools you've made use of to make this change

I made use of Clerk's custom session claims. I manually added an 'admin' role on one of my registered users.

3. How this change affects the user experience

Only signed-in and admin users can view the employee directory, and only admins can create new entries for org roles and employees.

4. How this change affects your understanding, or conceptualization, of the app.

Clerk is awesome. Instead of building an authN and authZ (frontend/backend) from scratch, we can leverage available and reputable service providers, like Clerk, to do all heavy-lifting for us. This saves a lot of time in dev, and allows us to focus more on app design/choices.
