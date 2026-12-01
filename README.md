# NOAF website

The deployable website is in public/. Upload the contents of this project to the root of your GitHub repository. For a static build use python3 build.py and publish public/. For a manual static upload use the contents of public/ including its assets and catalogue-photos folders.

The layout is in source/home.html. Styles and enquiry interactions are in public/assets/. Firebase Hosting users can deploy with firebase deploy --only hosting --project noafstore-42788.

## Update the catalogue

Edit source/catalogue.json locally. To add a product, copy an entry, give it a unique id, select an existing category, and update its name, description and image. Put new photos in public/catalogue-photos/ and use /catalogue-photos/filename.webp as the image path. Remove an entry to remove its card. Keep a backup of your edited catalogue.

Run python3 build.py with Python 3.9 or later and repeat the deploy command. The homepage layout is in source/home.html. Customers can browse and send enquiries on WhatsApp. All edits happen in your project files. This export uses the project catalogue snapshot, and does not synchronize later edits from the hosted demo.
