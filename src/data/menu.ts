/**
 * The full menu, copied from the owner's printed menu photos (WhatsApp images dated 2026-11-17,
 * saved in D:\Claude, transcribed 2026-11-25 to 2026-11-27). Names and prices are as printed.
 * Dish descriptions are left out on purpose (short page, quick to scan).
 *
 * Floors (owner, 2026-11-25): the ground floor serves everything except North Indian; the first
 * floor serves the full menu. A section with `northIndian: true` is first floor only.
 *
 * Gaps in the supplied photos:
 *  - The page that heads the hot drinks list (it starts at "Hot Milk") was not supplied, so that
 *    section is titled "Hot Drinks" here.
 *  - The Chole Bhatura page starts mid-list ("with extra paneer"); the plain Chole Bhatura line was
 *    not supplied.
 *  - "Dal" and "Hot Drinks" are our own section titles; every other title is printed on the menu.
 *
 * TODO(owner): only one price list was supplied, so both floors show these prices. Confirm.
 */

export type Floor = "ground" | "first";

/** [name, price as printed, flags]. Flags: "c" = chef's special (hat icon), "s" = spicy (chilli icon). */
export type Dish = [name: string, price: string, flags?: "c" | "s" | "cs"];

export interface MenuSection {
  id: string;
  title: string;
  hours?: string;
  note?: string;
  northIndian?: boolean;
  dishes: Dish[];
}

export interface MenuGroup {
  id: string;
  label: string;
  sections: MenuSection[];
}

export const menu: MenuGroup[] = [
  {
    id: "south-indian",
    label: "South Indian",
    sections: [
      {
        id: "south-indian",
        title: "South Indian",
        hours: "8:00 AM to 12:00 noon, 4:00 PM to 11:30 PM",
        dishes: [
          ["Idly (1 / 2 pcs)", "48 / 90"],
          ["Rava Idly (1 / 2 pcs)", "57 / 105"],
          ["Thatte Idly", "62"],
          ["Ghee Thatte Idly", "76"],
          ["Ghee Pudi Thatte Idly", "90", "c"],
          ["Ghee Sambar Button Idly", "95", "c"],
          ["Vada (1 / 2 pcs)", "57 / 114"],
          ["Single Idli Vada", "105"],
          ["Double Idli Vada", "147"],
          ["Kesari Bath", "100"],
          ["Khara Bath", "90"],
          ["Chow Chow Bath", "176"],
          ["Pongal", "105"],
          ["Bisi Bele Bath", "133"],
          ["Any Mixed Rice Bath (Lemon Rice, Puliyogare)", "133"],
          ["Any Dum Rice Bath (Veg Pulav, Vangi Bath, Tomato Bath)", "157"],
          ["Poori Saagu (3 pcs)", "133"],
          ["Mangalore Buns (1 / 2 pcs)", "62 / 114"],
        ],
      },
      {
        id: "dosa",
        title: "Dosa",
        hours: "8:00 AM to 12:00 noon, 4:00 PM to 11:30 PM",
        note: "Extra butter ₹20, cheese ₹30",
        dishes: [
          ["Plain Dosa", "114"],
          ["Masala Dosa", "147"],
          ["Mysore Masala Dosa", "157"],
          ["Open Dosa", "162", "c"],
          ["Set Dosa", "147"],
          ["Ghee Dosa", "147"],
          ["Ghee Masala Dosa", "176"],
          ["Ghee Pudi Dosa", "157"],
          ["Ghee Pudi Masala Dosa", "166", "c"],
          ["Rava Dosa", "147"],
          ["Onion Rava Dosa", "162"],
          ["Rava Masala Dosa", "176"],
          ["Onion Rava Masala Dosa", "162"],
          ["Butter Plain Dosa", "147"],
          ["Butter Masala Dosa", "176"],
          ["Cheese Dosa", "176"],
          ["Cheese Masala Dosa", "200"],
          ["Paper Plain Dosa", "162"],
          ["Paper Masala Dosa", "200"],
          ["Spring Dosa", "176", "c"],
          ["Schezwan Dosa", "162", "s"],
        ],
      },
      {
        id: "weekend-dosa",
        title: "Week End Special Dosa",
        hours: "8:00 AM to 12:00 noon, 4:00 PM to 11:30 PM",
        dishes: [
          ["Mini Tiffin", "223"],
          ["Neer Dosa", "128"],
          ["Palak Dosa", "128"],
          ["Palak Masala Dosa", "162"],
          ["Ragi Dosa", "162"],
          ["Moong Dosa (Pesarattu)", "162"],
          ["Methi Dosa", "162"],
        ],
      },
      {
        id: "uttappa",
        title: "Uttappa",
        hours: "8:00 AM to 12:00 noon, 4:00 PM to 11:30 PM",
        dishes: [
          ["Plain Uttappa", "128"],
          ["Onion Uttappa", "147"],
          ["Onion Capsicum Uttappa", "147"],
          ["Tomato Uttappa", "147"],
        ],
      },
      {
        id: "evening-snacks",
        title: "Evening Snacks",
        hours: "4:00 PM to 8:00 PM",
        dishes: [
          ["Shavige Bath", "105"],
          ["Avalakki Bath", "105"],
          ["Bajji", "95"],
          ["Bonda Soup", "95"],
          ["Mangalore Goli Baji", "95"],
        ],
      },
    ],
  },
  {
    id: "chaat",
    label: "Chaat & Snacks",
    sections: [
      {
        id: "chat-corner",
        title: "Chat Corner",
        hours: "10:00 AM to 11:30 PM",
        dishes: [
          ["Bhel", "133"],
          ["Corn Bhel", "133"],
          ["Pani Puri", "133"],
          ["Masala Puri", "147"],
          ["Aloo Puri", "152"],
          ["Sev Batata Puri", "152"],
          ["Samosa Chat", "147"],
          ["Aloo Tikki Chat", "152"],
          ["Kachori Chat", "147"],
        ],
      },
      {
        id: "cold-chat",
        title: "Cold Chat",
        hours: "10:00 AM to 11:30 PM",
        dishes: [
          ["Dahi Puri", "152"],
          ["Dahi Samosa", "152"],
          ["Dahi Kachori", "162"],
          ["Sev Dahi Batata Puri", "162"],
          ["Dahi Vada", "133"],
          ["Dahi Dhokla", "162"],
          ["Papadi Chaat", "162"],
          ["Palak Patta Chaat", "162"],
          ["Bhalla Papadi", "162"],
          ["Raj Kachori", "162", "c"],
        ],
      },
      {
        id: "quick-bites",
        title: "Quick Bites",
        hours: "10:00 AM to 11:30 PM",
        dishes: [
          ["Vada Pav", "143"],
          ["Samosa (1 / 2 pc)", "48 / 86"],
          ["Kachori (1 / 2 pc)", "67 / 134"],
          ["Plain Dhokla", "133"],
        ],
      },
      {
        id: "sab-ki-mann-pasand",
        title: "Sab Ki Mann Pasand",
        hours: "10:00 AM to 11:30 PM",
        dishes: [
          ["Pav Bhaji", "228"],
          ["Jain Pav Bhaji", "247"],
          ["Cheese Pav Bhaji", "261"],
          ["Kadai Handi Pav Bhaji", "261", "c"],
          ["Masala Pav", "181"],
          ["Extra Pav", "100"],
          ["Tava Pulav", "318"],
          ["Tava Pulav with Cheese", "347"],
          ["Roasted / Fried Papad", "71"],
          ["Masala Papad", "114"],
        ],
      },
    ],
  },
  {
    id: "chinese",
    label: "Chinese",
    sections: [
      {
        id: "soup",
        title: "The Soup Kettle",
        hours: "11:00 AM to 11:30 PM",
        dishes: [
          ["Veg Clear Soup", "200"],
          ["Tomato Soup", "200"],
          ["Cream of Broccoli Soup", "228", "c"],
          ["Manchow Soup", "219", "cs"],
          ["Sweet Corn Soup", "219"],
          ["Sweet Corn Veg Soup", "228"],
          ["Cream of Mushroom Soup", "228", "c"],
          ["Hot & Sour Soup", "219"],
          ["French Onion Soup", "200"],
          ["Lemon Coriander Soup", "200", "c"],
          ["Palak Soup", "200"],
        ],
      },
      {
        id: "chinese-starters",
        title: "Chinese Starters",
        hours: "11:00 AM to 11:30 PM",
        dishes: [
          ["Paneer Manchurian (Dry / Gravy)", "333"],
          ["Paneer Chilly", "366", "s"],
          ["Paneer 65", "333"],
          ["Paneer Crispy / Pepper Dry", "366"],
          ["Paneer Hasmukh", "366", "c"],
          ["Crunchy Paneer Schezwan", "375"],
          ["Mushroom Manchurian / Chilly / 65", "318 / 333 / 318"],
          ["Mushroom Kodiali", "318", "c"],
          ["Mushroom Pepper Dry / Butter Garlic", "366 / 342"],
          ["Baby Corn Manchurian / Chilly / 65", "285 / 285 / 304"],
          ["Gobi Manchurian (Dry / Gravy)", "251"],
          ["Gobi Chilly / 65", "261 / 276"],
          ["Veg Ball Manchurian / Chilly", "276", "c"],
          ["Veg Green Chilli", "333", "s"],
          ["Crispy Veg", "333"],
          ["Spring Roll", "261"],
          ["Chinese Bhel", "219", "c"],
          ["Peri-Peri French Fries", "176"],
        ],
      },
      {
        id: "noodles",
        title: "The Noodle Wok",
        hours: "11:00 AM to 11:30 PM",
        dishes: [
          ["Vegetable Noodles", "276"],
          ["Singapore Noodles", "280", "c"],
          ["Schezwan Noodles", "285"],
          ["Mushroom Noodles", "304"],
          ["Fried Noodles", "276"],
          ["Paneer Noodles", "304"],
        ],
      },
      {
        id: "fried-rice",
        title: "The Wok-Fried Rice",
        hours: "11:00 AM to 11:30 PM",
        dishes: [
          ["Veg. Fried Rice", "276"],
          ["Paneer Fried Rice", "304"],
          ["Mushroom Fried Rice", "314"],
          ["Ginger Mushroom Fried Rice", "314", "c"],
          ["Singapore Fried Rice", "304", "c"],
          ["Palak Fried Rice", "285"],
          ["Schezwan Fried Rice", "304", "s"],
          ["Brown Garlic Chilly Fried Rice", "304", "s"],
        ],
      },
      {
        id: "chop-suey",
        title: "Chop-Suey Specials",
        hours: "11:00 AM to 11:30 PM",
        dishes: [
          ["American Chop-Suey", "285", "c"],
          ["Chinese Chop-Suey", "285", "c"],
        ],
      },
      {
        id: "manchurian-gravy",
        title: "Gravy Styled Manchurian",
        hours: "12:00 noon to 4:00 PM, 7:00 PM to 11:30 PM",
        dishes: [
          ["Baby Corn Manchurian", "285"],
          ["Paneer Manchurian", "318"],
          ["Veg Manchurian", "276"],
          ["Gobi Manchurian", "261"],
          ["Mushroom Manchurian", "318"],
        ],
      },
    ],
  },
  {
    id: "north-indian",
    label: "North Indian",
    sections: [
      {
        id: "tandoori",
        title: "Tandoori Starters",
        hours: "12:00 noon to 4:00 PM, 7:00 PM to 11:30 PM",
        northIndian: true,
        dishes: [
          ["Paneer Tikka", "342"],
          ["Peri-Peri Paneer Tikka", "342"],
          ["Malai / Reshmi Paneer Tikka", "342", "c"],
          ["Hariyali Paneer Tikka", "271"],
          ["Lasuni Paneer Tikka", "342"],
          ["Rosali Paneer Tikka", "342"],
          ["Tandoori Broccoli / Tandoori Ka Phool", "342 / 285"],
          ["Mushroom Tikka / Kumbh Khazana", "342", "c"],
          ["Achari Aloo / Stuffed Aloo", "285"],
          ["Hara Bhara Kabab", "285"],
          ["Kandhari Kabab / Reshmi Kabab", "304"],
          ["Veg Seekh Kabab", "238"],
        ],
      },
      {
        id: "curries",
        title: "Choice of Curries",
        hours: "12:00 noon to 4:00 PM, 7:00 PM to 11:30 PM",
        northIndian: true,
        dishes: [
          ["Paneer Butter Masala", "375"],
          ["Paneer Tikka Masala", "385"],
          ["Paneer Bhurji", "375"],
          ["Mutter Paneer", "342"],
          ["Paneer Kofta", "342", "c"],
          ["Kadai Paneer", "366", "s"],
          ["Paneer Shahi Korma", "375", "c"],
          ["Paneer Kholapuri", "304", "cs"],
          ["Paneer Do Pyaza", "342", "c"],
          ["Paneer Korma", "366"],
          ["Veg Makhanwala", "333", "c"],
          ["Veg Kolhapuri", "366"],
          ["Veg Hyderabadi", "342", "s"],
          ["Kaju Masala", "418", "c"],
          ["Malai Kofta", "342", "c"],
          ["Kaju Mutter", "418"],
          ["Mushroom Masala / Kadai", "375"],
          ["Veg Shahi Korma", "366"],
          ["Methi Malai Mutter", "333"],
          ["Green Peas Masala", "333"],
          ["Veg Kofta", "304"],
          ["Kadai Veg", "342"],
          ["Baby Corn Masala", "342"],
          ["Veg Pepper Masala", "366"],
          ["Palak (Paneer / Corn / Aloo)", "318"],
          ["Channa Masala", "285"],
          ["Aloo Gobi / Methi / Jeera", "304"],
          ["Gobi Masala", "285"],
          ["Aloo Mutter Curry", "285"],
          ["Veg Do Pyaza", "333"],
          ["Bendi Masala", "304"],
        ],
      },
      {
        id: "dal",
        title: "Dal",
        hours: "12:00 noon to 4:00 PM, 7:00 PM to 11:30 PM",
        northIndian: true,
        dishes: [
          ["Dal Makhani", "304"],
          ["Dal Lasooni", "304"],
          ["Dal Palak", "304"],
          ["Dal Punjabi / Dal Methi", "304"],
          ["Dal Tadka", "304"],
          ["Dal Fry", "285"],
        ],
      },
      {
        id: "roti",
        title: "The Roti Basket",
        hours: "12:00 noon to 4:00 PM, 7:00 PM to 11:30 PM",
        northIndian: true,
        dishes: [
          ["Roti / Butter Roti", "71 / 90"],
          ["Methi Roti", "90"],
          ["Fulka (2 pcs)", "90"],
          ["Naan / Butter Naan", "90 / 114"],
          ["Garlic Naan / Garlic Butter Naan", "100 / 114"],
          ["Kulcha / Butter Kulcha", "100 / 114"],
          ["Lacha Paratha / Butter Lacha Paratha", "114 / 128"],
        ],
      },
      {
        id: "biryani",
        title: "Basmati La-Jawaab",
        hours: "12:00 noon to 4:00 PM, 7:00 PM to 11:30 PM",
        northIndian: true,
        dishes: [
          ["Veg Biryani", "314"],
          ["Veg Handi Biryani", "342"],
          ["Hyderabadi Biryani", "342", "s"],
          ["Mughalai Biryani", "342", "cs"],
          ["Navarathna Biryani", "375", "c"],
        ],
      },
      {
        id: "parathas",
        title: "Garam Tawa Parathas",
        hours: "12:00 noon to 4:00 PM, 7:00 PM to 11:30 PM",
        note: "Each is one large paratha, served with black dal, chole, raitha and pickle",
        northIndian: true,
        dishes: [
          ["Paneer Paratha", "228"],
          ["Cheese Paratha", "261"],
          ["Aloo Paratha", "200"],
          ["Methi Paratha", "200"],
          ["Muli Paratha", "200"],
          ["Capsicum Paratha", "200"],
          ["Pudina Paratha", "200"],
          ["Green Peas Paratha", "200"],
          ["Onion Paratha", "200"],
          ["Babycorn Paratha", "200"],
          ["Mushroom Paratha", "219"],
          ["Plain Paratha", "162"],
        ],
      },
      {
        id: "combination-parathas",
        title: "Combination Parathas",
        hours: "12:00 noon to 4:00 PM, 7:00 PM to 11:30 PM",
        northIndian: true,
        dishes: [
          ["Garlic Cheese Paratha", "247"],
          ["Mutter Paneer Paratha", "247"],
          ["Aloo Paneer Paratha", "247"],
          ["Aloo Methi Paratha", "219"],
          ["Aloo Gobi Paratha", "219"],
          ["Aloo Capsicum Paratha", "219"],
          ["Aloo Onion Paratha", "219"],
        ],
      },
      {
        id: "chole-bhatura",
        title: "Chole Bhatura",
        northIndian: true,
        dishes: [
          ["Chole Bhatura with Extra Paneer", "253"],
          ["Chole Bhatura with Extra Aloo", "231"],
          ["Extra Bhatura", "162"],
          ["Extra Chole", "162"],
        ],
      },
      {
        id: "fresh-cool",
        title: "Fresh & Cool",
        hours: "10:00 AM to 4:00 PM, 6:00 PM to 11:30 PM",
        // Printed with the tandoori starters and curries; treated as part of the North Indian meal.
        northIndian: true,
        dishes: [
          ["Green Salad", "100"],
          ["Vegetable Raitha", "100"],
          ["Boondi Raitha", "114"],
          ["Pineapple Raitha", "114"],
        ],
      },
    ],
  },
  {
    id: "drinks-desserts",
    label: "Drinks & Desserts",
    sections: [
      {
        id: "hot-drinks",
        title: "Hot Drinks",
        dishes: [
          ["Hot Milk", "33"],
          ["Hot Badam Milk", "62"],
          ["Horlicks", "62"],
          ["Boost", "62"],
          ["Bournvita", "62"],
          ["Jaggery Tea / Coffee", "62"],
        ],
      },
      {
        id: "lassi",
        title: "Lassi",
        hours: "8:00 AM to 11:30 PM",
        dishes: [
          ["Sweet Lassi", "143"],
          ["Salt Lassi", "143"],
          ["Special Lassi", "176"],
          ["Butter Milk", "114"],
        ],
      },
      {
        id: "falooda",
        title: "The Falooda Corner",
        hours: "8:00 AM to 11:30 PM",
        dishes: [
          ["Special Falooda (mini ₹205)", "276", "c"],
          ["Kesar Falooda (mini ₹160)", "228"],
          ["Royal Falooda (mini ₹160)", "228"],
          ["Kulfi Falooda", "228"],
        ],
      },
      {
        id: "creamy-desserts",
        title: "Creamy Desserts",
        hours: "8:00 AM to 11:30 PM",
        dishes: [
          ["Chickoo Cream", "261"],
          ["Chickoo Special", "304"],
          ["Lychee Cream", "303"],
          ["Lychee Special", "318"],
          ["Seethaphal Cream", "285"],
          ["Seethaphal Special", "318"],
        ],
      },
      {
        id: "fresh-fruit",
        title: "Fresh Fruit Corner",
        hours: "8:00 AM to 11:30 PM",
        dishes: [
          ["Jelly with Ice Cream", "176"],
          ["Fruit Salad with Ice Cream", "200"],
          ["Fruit Salad with Jelly & Ice Cream", "219"],
          ["Cut Fruits with Ice Cream", "219"],
          ["Fruit Salad", "162"],
          ["Mix Fruit Plate", "190"],
        ],
      },
      {
        id: "ice-cream",
        title: "Ice-Cream Scoops",
        hours: "8:00 AM to 11:30 PM",
        dishes: [
          ["Belgium Dark Chocolate", "133"],
          ["Butter Scotch", "124"],
          ["Anjeer Badam", "133"],
          ["Pista", "128"],
          ["Black Currant", "128"],
          ["Sahi Nuts", "133"],
          ["Vanilla", "100"],
          ["Chocolate", "114"],
          ["Strawberry", "114"],
          ["Mango", "114"],
        ],
      },
    ],
  },
];

export const servedOn = (s: MenuSection, floor: Floor) => floor === "first" || !s.northIndian;
