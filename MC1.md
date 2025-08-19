# MC1 - Create the Admin Page

STR:
1. Create a new jsx file inside of pages called Admin (and also create the css)
2. Create structure for react file (adding the function, do the correct imports and DON'T FORGET about the export)
3. Add a simple h1 title that says "Admin Page"
4. Create a new option inside of the navbar
5. Link the new option to the Admin.jsx inside of App.jsx (make sure you can travel between the navbar options)

# MC2 - Add the product Form

STR:
1. Create a new state variable called product (e.g. const[product, setProduct] = useState({...}))
2. The product variable should have the following attributes: title, price, image
3. Create the product form under the section called "Product Section" (follow the same structure of the discounts sections)
4. Make sure to modify the name property of the input fields
5. Create a new function called handleProductEvent that is going to save the data into the product object
6. Create a new function called saveProduct that is going to print the product