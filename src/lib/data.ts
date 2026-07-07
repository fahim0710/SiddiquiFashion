import wovenLabelImage from "../../Photo for siddiqui/woven label.png"
import handTagImage from "../../Photo for siddiqui/handtag.png"
import printedLabelImage from "../../Photo for siddiqui/printed label.png"
import priceTagImage from "../../Photo for siddiqui/price tag image.jfif"
import polybagImage from "../../Photo for siddiqui/polybag.jfif"
import laceBeltImage from "../../Photo for siddiqui/lacebelt.jfif"

export const categories = [
  {
    id: "printed-labels",
    title: "Printed Labels",
    desc: "Full-colour offset & flexo printed fabric labels",
    capacity: "2,000,000 pcs/month",
    image: printedLabelImage
  },
  {
    id: "woven-labels",
    title: "Woven Labels",
    desc: "Precision-woven fabric labels for premium garments",
    capacity: "1,500,000 pcs/month",
    image: wovenLabelImage
  },
  {
    id: "hang-tags",
    title: "Hang Tags",
    desc: "Custom die-cut paper hang tags with finishing options",
    capacity: "3,000,000 pcs/month",
    image: handTagImage
  },
  {
    id: "price-tags-stickers",
    title: "Price Tags & Stickers",
    desc: "Barcode, price point, and promotional sticker tags",
    capacity: "On request",
    image: priceTagImage
  },
  {
    id: "polybag-backboard",
    title: "Polybag & Backboard",
    desc: "Transparent polybags and chipboard backboards for packaging",
    capacity: "On request",
    image: polybagImage
  },
  {
    id: "lace-belt-elastic-packaging",
    title: "Lace, Belt, Elastic & Packaging",
    desc: "Drawstring, ribbon, button, thread, carton packaging",
    capacity: "On request",
    image: laceBeltImage
  }
];

export const machines = [
  { name: "Roland Favorit (Germany)", qty: 1 },
  { name: "Heidelberg Offset", qty: 1 },
  { name: "Konica Minolta bizhub C1070", qty: 1 },
  { name: "China Paper Cutting", qty: 2 },
  { name: "China Die Cutting", qty: 2 },
  { name: "Pasting Machine", qty: 1 },
  { name: "Label Printing Machine-Flexo", qty: 1 },
  { name: "Label Printing Machine-Local", qty: 1 },
  { name: "Ultrasonic Cutting Machine (Woven)", qty: 1 },
  { name: "Ultrasonic Cutting Machine (Printed)", qty: 1 },
  { name: "Label Curing Machine", qty: 1 },
  { name: "Delivery Van-Toyota", qty: 1 },
  { name: "Computer", qty: 6 },
  { name: "Lamination Machine", qty: 1 },
  { name: "Spot Machine", qty: 1 },
];
