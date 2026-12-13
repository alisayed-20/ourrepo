
import reactImg from "../assets/react.png";
import nodeImg from "../assets/nodejs.jpg";
import pythonImg from "../assets/python.png";
import cssImg from "../assets/css.png";
const products = [
  {
    title: "React.js",
    description: "Learn React.js to build modern and interactive user interfaces",
    price: 1500,
    id: 1,
    img: reactImg
  },
  {
    title: "Node.js",
    description: "Learn Node.js to build scalable backend applications and REST APIs",
    price: 1200,
    id: 2,
    img: nodeImg
  },
  {
    title: "Python",
    description: "Learn Python programming from scratch",
    price: 1000,
    id: 3,
    img: pythonImg
  },
  {
    title: "HTML & CSS",
    description: "Learn HTML and CSS from scratch to build and style modern web pages",
    price: 0,
    id: 4,
    img: cssImg
  }
];

export default products;
