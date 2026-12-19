// Name | price(s) | quantity | inclusions. Prefix ! for non-veg, ? for unconfirmed.
const bread = 'Butter Nan / Lacha Prantha -2 / Tandoori Roti -3';
const sections = [
['Breakfast & Parathas','Curd/Butter One Time',`
Plain Paratha|40
Aloo Paratha|50
Besan Paratha|50
Gobhi Paratha|60
Mix Paratha|60
Paneer Paratha|70
Tandoori Aloo Paratha|70
Tandoori Mix Paratha|80
Tandoori Paneer Paratha|90`],
['Sunday Specials','Sundays only',`
Aloo Kulcha with Chhole|80
Mix Kulcha with Chhole|90
Paneer Kulcha with Chhole|110
Chur Chur Naan with Chhole|100
Chhole Bhatura|110|2 pc|+ Chhole
Chhole Puri|90|3 pc`],
['Beverages','',`
Sweet Lassi|70
Salt Lassi|60
Mango Lassi|70
Strawberry Lassi|70
?Soup|40
Tea|25
Coffee|40`],
['Vegetarian Starters & Snacks','',`
Malai Paneer Tikka|250
Masala Paneer Tikka|220
Haryali Paneer Tikka|220
Malai Soya Champ|240
Masala Soya Champ|220
Mushroom Duplex|220
Veg Dry Manchurian|220
Veg Gravy Manchurian|200
Cheese Chilli Dry|240
Cheese Chilli Gravy|240
Honey Chilli Potato|180
Honey Chilli Cauliflower|220
Cheese Finger|240
?Hakka Noodles|160
?Chilli Garlic Noodles|180
Veg Noodles|140
Crispy Corn|180
French Fries|150
?Spring Roll|140`],
['Non-Vegetarian Starters','',`
!Chicken Tikka|350|8 pieces
!Chicken Tangri|350|4 pieces
!Malai Chicken Tikka|380|8 pieces
!Tandoori Chicken|280/490
!Kalmi Chicken|380
!Peshawari Chicken|250/500||Confirm portions
!Afgani Chicken|350/570||Confirm portions
!Chicken Seekh Kabab|360
!Mutton Seekh Kabab|380
!Chicken Kali Mirch Tikka|380
!Chicken Achari Tikka|360
!Haryali Chicken Tikka|370`],
['Vegetarian Main Course','',`
Jeera Allu|150
Dal Makhani|240
Yellow Dal|180
Punjabi Chhole|200
Rajma|200
Mix Veg.|180
Kadi Pakoda|140
Soya Champ Masala|240
Soya Kadai Champ|250
Shahi Paneer|250
Kadai Paneer|240
Methi Malai Paneer|250
Paneer Butter Masala|240
Paneer Tikka Butter Masala|280
Matar Paneer|240
Cheese Tomato|240
Palak Paneer|240
Palak Kofta|240
Paneer Tawa Masala|240
Paneer Makhani|250
Paneer Lababdar|260
Paneer Do Pyaja|240
Paneer Bhurji|240
Palak Corn|240
Mushroom Masala|250
Malai Kofta|280`],
['Non-Vegetarian Main Course','',`
!Butter Chicken|380/580
!Palak Chicken|400/600
!Butter Chicken (Boneless)|400/600
!Tawa Chicken|360/560
!Chicken Lababdar|390/590
!Kadhai Chicken|380/580
!Chicken Tikka Butter Masala|400/600
!Chicken Curry|380/550
!Masala Chicken|380/580
!Mutton Curry|550|Half
!Mutton Rogan Josh|570|Half
!Mutton Tikka|580|Half
!Mutton Chilly|580|Half
!Mutton Masala|540|Half`],
['Rice & Biryani','',`
Plain Rice|120
?Fried Rice|140
?Chilli Garlic Rice|160
Veg Pulao|150
Jeera Rice|140
Veg Biryani|180`],
['Rice Combos','',`
Rajma Rice|160
Kadhi Rice|150
Chhole Rice|150
Dal Makhani Rice|150
Paneer Rice|180
!Chicken Rice|200`],
['Indian Breads','',`
Garlic Butter Naan|70
Garlic Naan|60
Butter Naan|40
Plain Naan|30
Lachha Prantha|40
Missi Roti|30
Tandoori Roti|12
Tandoori Butter Roti|15
Tava Roti/Butter Roti|15/16`],
['Thalis','',`
Thali|150||Mix Veg. + Dal Makhani + Raita + 3 Roti + Salad
Punjabi Thali|180||Paneer item + Dal Makhani + Raita + 2 Butter Roti + Rice + Gulab Jamun/Kheer
Deluxe Thali|220||Paneer item + Dal Makhani + Mix Veg + Raita + 2 Lachha Prantha + Rice + Gulab Jamun/Kheer
Chandigarh Tadka Special Thali|260||Paneer item + Dal Makhani + Mix Veg + Raita + 1 Butter Naan + 1 Lachha Prantha + Rice + Gulab Jamun`],
['Raita & Salad','',`
Plain Dahi|70
Bundi Raita|90
Mix Raita|100
Green Salad|70`],
['Rolls','',`
Mushroom Tikka Roll|150
Paneer Tikka Roll|180
Paneer Malai Tikka Roll|200
Soya Masala Roll|150
Soya Malai Roll|160
!Chicken Tikka Roll|220
!Chicken Malai Tikka Roll|240
!Egg Roll|140`],
['Meal Combos','',`
?Cheese Naan with Gravy|200
Dal Makhani|240||${bread}
Kadhai Paneer/Shahi Paneer|250||${bread}
!Butter Chicken|280||${bread}
!Masala Chicken|270||${bread}
!Chicken Nan with Gravy|250`],
['Sweets & Desserts','',`
Hot Gulab Jamun|30|1 pc
Kheer Katori|50
Kheer Box|150
?Cup Cake|50
?Icecream|40|Per Scoop|Vanilla/Butterscotch`],
['Fresh Cakes','Cakes are available according to theme also',`
?Pineapple/Vanilla Cake|300
?Butterscotch Cake|300
?Dutch Chocolate Cake|350
?Truffle Cake|400
?Red Velvet Cake|500
?Blueberry Cake|350
?Strawberry Cake|350
?Black Forest Cake|350
?Rasmalai Cake|450`]
];
const menu = sections.map(([category,note,rows],index)=>({
 category,note,id:'section-'+index,
 items:rows.trim().split('\n').map(row=>{
  const [raw,value,quantity='',description='']=row.split('|');
  const name=raw.replace(/^[!?]/,'');
  const prices=value.split('/').map(Number);
  const labels=name.includes('Tava Roti')?name.split('/'):description==='Confirm portions'?['','']:['Half','Full'];
  return {id:index+'-'+name.toLowerCase().replace(/\W+/g,'-'),category,name,quantity,description,
    availability:category==='Sunday Specials'?'Sunday':'listed',
    diet:({'!':'nonveg','?':'unknown'})[raw[0]]||'veg',
    price:prices.length===1?prices[0]:null,
    variants:prices.length===1?[]:prices.map((price,i)=>({label:labels[i],price}))};
 })
}));
