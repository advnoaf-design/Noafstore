# NOAF website for Firebase Hosting

Upload the ZIP to Cloud Shell, then run these commands from the directory containing the ZIP.

    unzip NOAF-Firebase.zip
    cd NOAF-Firebase
    firebase deploy --only hosting --project noafstore-42788

Use a Firebase CLI signed into an account with deployment access. Deployment replaces the Hosting release at noafstore-42788.web.app. Only public/ is served. There is no npm install, database setup or build step for the first deployment.

## Update the catalogue

Edit source/catalogue.json locally. To add a product, copy an entry, give it a unique id, select an existing category, and update its name, description and image. Put new photos in public/catalogue-photos/ and use /catalogue-photos/filename.webp as the image path. Remove an entry to remove its card. Keep a backup of your edited catalogue.

Run python3 build.py with Python 3.9 or later and repeat the deploy command. The homepage layout is in source/home.html. Customers can browse and send enquiries on WhatsApp. All edits happen in your private project files. This export uses the project catalogue snapshot, and does not synchronize later edits from the hosted demo.
