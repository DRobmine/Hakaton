import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  BookOpen, 
  CheckCircle, 
  Lock, 
  PlayCircle, 
  Clock, 
  Trophy,
  ChevronRight,
  Code,
  FileText,
  Palette,
  Layout,
  Type,
  Zap
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

// CSS focused lessons data
const cssLessonsData = [
  {
    id: 1,
    title: 'CSS Selectors & Basics',
    duration: '20 min',
    difficulty: 'beginner',
    completed: false,
    content: `
      <h3>CSS Selectors and Basic Syntax</h3>
      <p>CSS (Cascading Style Sheets) is used to style and layout web pages. Selectors are patterns used to select the elements you want to style.</p>
      
      <h4>Basic Selector Types</h4>
      <p>Understanding different types of selectors is crucial for applying styles precisely to the right elements.</p>
      
      <h4>CSS Syntax and Structure</h4>
      <p>CSS rules consist of a selector and a declaration block containing property-value pairs.</p>
    `,
    cssCode: `/* Element Selectors */
/* Targets all elements of specified type */
h1 {
  color: #2c3e50;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

p {
  line-height: 1.6;
  margin-bottom: 1rem;
  color: #34495e;
}

/* Class Selectors */
/* Targets elements with specific class */
.primary-button {
  background-color: #3498db;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}

.secondary-button {
  background-color: #95a5a6;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

/* ID Selectors */
/* Targets single element with specific ID */
#main-header {
  background-color: #2c3e50;
  color: white;
  padding: 1rem;
  text-align: center;
}

#navigation {
  background-color: #34495e;
  padding: 1rem;
}

/* Universal Selector */
/* Targets all elements */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Grouping Selectors */
/* Applies same styles to multiple selectors */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Arial', sans-serif;
  font-weight: bold;
  color: #2c3e50;
}

/* Descendant Selectors */
/* Targets elements that are descendants */
.navbar li {
  display: inline-block;
  margin-right: 1rem;
}

.container p {
  font-size: 1.1rem;
  line-height: 1.8;
}

/* Child Selector */
/* Targets direct children only */
.menu > li {
  border-bottom: 1px solid #ecf0f1;
  padding: 0.5rem 0;
}

/* Attribute Selectors */
/* Targets elements with specific attributes */
input[type="text"] {
  border: 2px solid #bdc3c7;
  padding: 8px 12px;
  border-radius: 4px;
  width: 100%;
}

a[target="_blank"] {
  color: #e74c3c;
}

img[alt] {
  border: 2px solid #3498db;
}

/* Pseudo-classes */
/* Special state of elements */
a:hover {
  color: #2980b9;
  text-decoration: underline;
}

button:active {
  transform: scale(0.98);
}

input:focus {
  border-color: #3498db;
  outline: none;
  box-shadow: 0 0 5px rgba(52, 152, 219, 0.5);
}

li:first-child {
  font-weight: bold;
}

li:last-child {
  margin-bottom: 0;
}

tr:nth-child(even) {
  background-color: #f8f9fa;
}`,
    explanation: `
      <h4>Basic Selector Types:</h4>
      <ul>
        <li><code>element</code> - Targets all elements of specified type</li>
        <li><code>.class</code> - Targets elements with specific class</li>
        <li><code>#id</code> - Targets single element with specific ID</li>
        <li><code>*</code> - Universal selector (all elements)</li>
      </ul>
      
      <h4>Combinator Selectors:</h4>
      <ul>
        <li><code>selector1 selector2</code> - Descendant selector</li>
        <li><code>selector1 > selector2</code> - Child selector</li>
        <li><code>selector1, selector2</code> - Group selector</li>
      </ul>
      
      <h4>Attribute Selectors:</h4>
      <ul>
        <li><code>[attribute]</code> - Elements with attribute</li>
        <li><code>[attribute="value"]</code> - Attribute with exact value</li>
        <li><code>[attribute^="value"]</code> - Attribute starting with value</li>
      </ul>
      
      <h4>Common Pseudo-classes:</h4>
      <ul>
        <li><code>:hover</code> - Mouse over element</li>
        <li><code>:active</code> - Element being activated</li>
        <li><code>:focus</code> - Element has focus</li>
        <li><code>:first-child</code> - First child element</li>
        <li><code>:nth-child(n)</code> - nth child element</li>
      </ul>
    `
  },
  {
    id: 2,
    title: 'Box Model & Layout',
    duration: '25 min',
    difficulty: 'beginner',
    completed: false,
    content: `
      <h3>CSS Box Model and Layout Fundamentals</h3>
      <p>The CSS box model is fundamental to understanding how elements are sized and spaced on a web page.</p>
      
      <h4>Box Model Components</h4>
      <p>Every element is represented as a rectangular box with content, padding, border, and margin areas.</p>
      
      <h4>Display Properties</h4>
      <p>The display property determines how an element behaves in the document flow and how it interacts with other elements.</p>
    `,
    cssCode: `/* Box Model Basics */
.box-model-demo {
  width: 300px;
  height: 200px;
  padding: 20px;
  border: 5px solid #3498db;
  margin: 30px;
  background-color: #ecf0f1;
}

/* Content Box vs Border Box */
.content-box {
  box-sizing: content-box; /* Default */
  width: 300px;
  padding: 20px;
  border: 5px solid #e74c3c;
  /* Total width: 300 + 20 + 20 + 5 + 5 = 350px */
}

.border-box {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 5px solid #2ecc71;
  /* Total width: 300px (content becomes 300-20-20-5-5=250px) */
}

/* Display Properties */
.block-element {
  display: block;
  width: 100%;
  background-color: #3498db;
  color: white;
  padding: 10px;
  margin-bottom: 10px;
}

.inline-element {
  display: inline;
  background-color: #e74c3c;
  color: white;
  padding: 4px 8px;
  /* Width and height don't affect inline elements */
}

.inline-block-element {
  display: inline-block;
  width: 150px;
  height: 50px;
  background-color: #2ecc71;
  color: white;
  padding: 10px;
  margin: 5px;
  text-align: center;
}

/* None and Visibility */
.hidden-display {
  display: none; /* Removed from layout */
}

.hidden-visibility {
  visibility: hidden; /* Space reserved but invisible */
}

/* Margin and Padding Examples */
.margin-example {
  margin: 10px; /* All sides */
  margin: 10px 20px; /* Top/Bottom, Left/Right */
  margin: 10px 20px 15px; /* Top, Left/Right, Bottom */
  margin: 10px 20px 15px 5px; /* Top, Right, Bottom, Left */
}

.padding-example {
  padding: 15px;
  padding: 15px 25px;
  padding: 15px 25px 10px;
  padding: 15px 25px 10px 5px;
}

/* Auto Margins for Centering */
.center-horizontal {
  width: 80%;
  margin-left: auto;
  margin-right: auto;
  background-color: #34495e;
  color: white;
  padding: 20px;
  text-align: center;
}

/* Negative Margins */
.negative-margin {
  margin-top: -10px;
  background-color: #f39c12;
  padding: 15px;
}

/* Border Properties */
.border-examples {
  border: 2px solid #2c3e50; /* width style color */
  border-width: 2px;
  border-style: solid;
  border-color: #2c3e50;
  
  /* Individual sides */
  border-top: 3px dashed #e74c3c;
  border-right: 3px dotted #3498db;
  border-bottom: 3px double #2ecc71;
  border-left: 3px groove #f39c12;
  
  /* Border radius */
  border-radius: 8px;
  border-top-left-radius: 15px;
  border-bottom-right-radius: 15px;
}

/* Outline (outside border) */
.outline-example {
  outline: 3px solid #9b59b6;
  outline-offset: 5px;
}

/* Box Shadow */
.shadow-example {
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.3);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 
              0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

/* Practical Layout Example */
.card {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  margin: 20px auto;
  border: 1px solid #bdc3c7;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  background-color: white;
}

.card-header {
  margin: -20px -20px 20px -20px;
  padding: 15px 20px;
  background-color: #3498db;
  color: white;
  border-radius: 8px 8px 0 0;
}

.card-content {
  line-height: 1.6;
  color: #2c3e50;
}`,
    explanation: `
      <h4>Box Model Components:</h4>
      <ul>
        <li><strong>Content</strong> - Actual content of the element</li>
        <li><strong>Padding</strong> - Space between content and border</li>
        <li><strong>Border</strong> - Line around padding and content</li>
        <li><strong>Margin</strong> - Space between elements</li>
      </ul>
      
      <h4>Box Sizing:</h4>
      <ul>
        <li><code>content-box</code> - Default, width/height apply to content only</li>
        <li><code>border-box</code> - Width/height include padding and border</li>
      </ul>
      
      <h4>Display Values:</h4>
      <ul>
        <li><code>block</code> - Full width, starts on new line</li>
        <li><code>inline</code> - Flows with text, no width/height</li>
        <li><code>inline-block</code> - Flows like inline but accepts width/height</li>
        <li><code>none</code> - Completely removed from layout</li>
      </ul>
      
      <h4>Margin & Padding Shorthand:</h4>
      <ul>
        <li><code>10px</code> - All sides</li>
        <li><code>10px 20px</code> - Top/Bottom, Left/Right</li>
        <li><code>10px 20px 15px</code> - Top, Left/Right, Bottom</li>
        <li><code>10px 20px 15px 5px</code> - Top, Right, Bottom, Left</li>
      </ul>
    `
  },
  {
    id: 3,
    title: 'Flexbox & Grid',
    duration: '30 min',
    difficulty: 'intermediate',
    completed: false,
    content: `
      <h3>Modern CSS Layout: Flexbox and Grid</h3>
      <p>Flexbox and CSS Grid are powerful layout systems that make creating complex layouts much easier.</p>
      
      <h4>Flexbox Layout</h4>
      <p>Flexbox is designed for one-dimensional layouts - either a row or a column. It's perfect for component-level layouts.</p>
      
      <h4>CSS Grid Layout</h4>
      <p>CSS Grid is designed for two-dimensional layouts - both rows and columns. It's ideal for page-level layouts.</p>
    `,
    cssCode: `/* Flexbox Container Properties */
.flex-container {
  display: flex;
  flex-direction: row; /* row | row-reverse | column | column-reverse */
  flex-wrap: nowrap; /* nowrap | wrap | wrap-reverse */
  justify-content: flex-start; /* flex-start | flex-end | center | space-between | space-around | space-evenly */
  align-items: stretch; /* stretch | flex-start | flex-end | center | baseline */
  align-content: stretch; /* For multi-line flex containers */
  gap: 10px; /* Space between items */
  padding: 20px;
  background-color: #ecf0f1;
  min-height: 300px;
}

/* Flexbox Item Properties */
.flex-item {
  flex-grow: 0; /* How much item grows relative to others */
  flex-shrink: 1; /* How much item shrinks relative to others */
  flex-basis: auto; /* Default size before growing/shrinking */
  flex: 0 1 auto; /* Shorthand for grow shrink basis */
  align-self: auto; /* Override container's align-items */
  order: 0; /* Visual order (doesn't affect source order) */
}

/* Flexbox Examples */
.flex-row {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}

.flex-column {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;
}

.flex-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.flex-item-grow {
  flex: 1; /* flex-grow: 1, flex-shrink: 1, flex-basis: 0% */
}

.flex-item-fixed {
  flex: 0 0 200px; /* Won't grow or shrink, fixed at 200px */
}

/* CSS Grid Container Properties */
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; /* Fractional units */
  grid-template-rows: 100px auto 150px;
  grid-template-areas: 
    "header header header"
    "sidebar main main"
    "footer footer footer";
  gap: 20px;
  padding: 20px;
  background-color: #34495e;
  min-height: 400px;
}

/* Alternative Grid Template Syntax */
.grid-template-shorthand {
  display: grid;
  grid-template: 
    "header header" 100px
    "sidebar main" 1fr
    "footer footer" 150px / 250px 1fr;
}

/* Grid Item Properties */
.grid-item {
  grid-column-start: 1;
  grid-column-end: 2;
  grid-row-start: 1;
  grid-row-end: 2;
  grid-column: 1 / 2; /* Shorthand for start/end */
  grid-row: 1 / 2; /* Shorthand for start/end */
  grid-area: header; /* Named grid area */
  justify-self: stretch; /* align item within cell horizontally */
  align-self: stretch; /* align item within cell vertically */
}

/* Grid Areas Example */
.header {
  grid-area: header;
  background-color: #3498db;
}

.sidebar {
  grid-area: sidebar;
  background-color: #2ecc71;
}

.main {
  grid-area: main;
  background-color: #e74c3c;
}

.footer {
  grid-area: footer;
  background-color: #f39c12;
}

/* Auto-fit and Minmax */
.auto-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px;
}

/* Grid Line Naming */
.named-grid {
  display: grid;
  grid-template-columns: [sidebar-start] 250px [sidebar-end main-start] 1fr [main-end];
  grid-template-rows: [header-start] 80px [header-end content-start] auto [content-end footer-start] 60px [footer-end];
}

/* Practical Examples */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  padding: 40px;
}

.navigation-flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #2c3e50;
  color: white;
}

.form-layout-grid {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 15px;
  align-items: center;
}

.form-layout-grid label {
  text-align: right;
  font-weight: bold;
}

/* Responsive Grid */
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

@media (max-width: 1024px) {
  .responsive-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .responsive-grid {
    grid-template-columns: 1fr;
  }
}`,
    explanation: `
      <h4>Flexbox Container Properties:</h4>
      <ul>
        <li><code>flex-direction</code> - Main axis direction</li>
        <li><code>justify-content</code> - Alignment along main axis</li>
        <li><code>align-items</code> - Alignment along cross axis</li>
        <li><code>flex-wrap</code> - Single or multiple lines</li>
        <li><code>gap</code> - Space between items</li>
      </ul>
      
      <h4>Flexbox Item Properties:</h4>
      <ul>
        <li><code>flex-grow</code> - Ability to grow if needed</li>
        <li><code>flex-shrink</code> - Ability to shrink if needed</li>
        <li><code>flex-basis</code> - Default size before free space distribution</li>
        <li><code>align-self</code> - Override align-items for individual item</li>
        <li><code>order</code> - Visual reordering</li>
      </ul>
      
      <h4>CSS Grid Container Properties:</h4>
      <ul>
        <li><code>grid-template-columns/rows</code> - Define track sizes</li>
        <li><code>grid-template-areas</code> - Named grid areas</li>
        <li><code>gap</code> - Space between grid items</li>
        <li><code>grid-auto-flow</code> - Auto-placement algorithm</li>
      </ul>
      
      <h4>CSS Grid Item Properties:</h4>
      <ul>
        <li><code>grid-column/row</code> - Item placement</li>
        <li><code>grid-area</code> - Named area placement</li>
        <li><code>justify-self/align-self</code> - Individual alignment</li>
      </ul>
    `
  },
  {
    id: 4,
    title: 'Responsive Design',
    duration: '25 min',
    difficulty: 'intermediate',
    completed: false,
    content: `
      <h3>Responsive Web Design</h3>
      <p>Responsive design ensures your website looks great on all devices by adapting the layout to different screen sizes.</p>
      
      <h4>Media Queries</h4>
      <p>Media queries allow you to apply CSS rules based on device characteristics like screen width, height, and orientation.</p>
      
      <h4>Responsive Units</h4>
      <p>Using relative units like percentages, em, rem, and viewport units helps create flexible layouts that scale appropriately.</p>
    `,
    cssCode: `/* Media Query Syntax */
/* Basic media query for screen width */
@media screen and (max-width: 768px) {
  .container {
    padding: 10px;
  }
  
  .sidebar {
    display: none;
  }
}

/* Multiple conditions */
@media screen and (min-width: 769px) and (max-width: 1024px) {
  .grid-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Common Breakpoints */
/* Mobile First Approach - Start with mobile styles */

/* Small devices (landscape phones, 576px and up) */
@media (min-width: 576px) {
  .container {
    max-width: 540px;
    margin: 0 auto;
  }
}

/* Medium devices (tablets, 768px and up) */
@media (min-width: 768px) {
  .container {
    max-width: 720px;
  }
  
  .navigation {
    flex-direction: row;
  }
}

/* Large devices (desktops, 992px and up) */
@media (min-width: 992px) {
  .container {
    max-width: 960px;
  }
  
  .main-content {
    display: grid;
    grid-template-columns: 250px 1fr;
    gap: 30px;
  }
}

/* Extra large devices (large desktops, 1200px and up) */
@media (min-width: 1200px) {
  .container {
    max-width: 1140px;
  }
}

/* Responsive Units */
.responsive-units {
  /* Relative units */
  width: 80%; /* Percentage of parent */
  font-size: 1.5em; /* Relative to parent font-size */
  font-size: 1.5rem; /* Relative to root font-size (usually 16px) */
  
  /* Viewport units */
  width: 100vw; /* 100% of viewport width */
  height: 100vh; /* 100% of viewport height */
  font-size: 4vw; /* 4% of viewport width */
  
  /* Minimum and maximum values */
  min-width: 300px;
  max-width: 1200px;
  min-height: 200px;
  max-height: 800px;
}

/* Flexible Images */
.responsive-image {
  max-width: 100%;
  height: auto;
  display: block;
}

.background-image {
  background-image: url('image.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

/* Responsive Typography */
.responsive-text {
  font-size: clamp(1rem, 2.5vw, 2rem);
  line-height: 1.6;
}

/* Mobile Navigation Pattern */
.mobile-nav {
  display: flex;
  flex-direction: column;
  background-color: #2c3e50;
}

.mobile-nav-toggle {
  display: none;
}

@media (max-width: 768px) {
  .mobile-nav-toggle {
    display: block;
    background: none;
    border: none;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
  }
  
  .nav-menu {
    display: none;
  }
  
  .nav-menu.active {
    display: flex;
    flex-direction: column;
  }
}

/* Responsive Grid System */
.grid-system {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 20px;
}

.col-1 { grid-column: span 1; }
.col-2 { grid-column: span 2; }
.col-3 { grid-column: span 3; }
.col-4 { grid-column: span 4; }
.col-6 { grid-column: span 6; }
.col-12 { grid-column: span 12; }

/* Responsive columns */
@media (max-width: 768px) {
  .col-md-1 { grid-column: span 1; }
  .col-md-2 { grid-column: span 2; }
  .col-md-12 { grid-column: span 12; }
}

/* Hide/Show elements based on screen size */
.desktop-only {
  display: block;
}

.mobile-only {
  display: none;
}

@media (max-width: 768px) {
  .desktop-only {
    display: none;
  }
  
  .mobile-only {
    display: block;
  }
}

/* Responsive Form */
.responsive-form {
  display: grid;
  grid-template-columns: 1fr;
  gap: 15px;
}

@media (min-width: 768px) {
  .responsive-form {
    grid-template-columns: 1fr 1fr;
  }
  
  .form-full-width {
    grid-column: 1 / -1;
  }
}

/* Flexible Container */
.flexible-container {
  width: 100%;
  padding: 20px;
  margin: 0 auto;
}

@media (min-width: 576px) {
  .flexible-container {
    width: 90%;
  }
}

@media (min-width: 768px) {
  .flexible-container {
    width: 80%;
  }
}

@media (min-width: 1200px) {
  .flexible-container {
    width: 70%;
    max-width: 1400px;
  }
}

/* Print Styles */
@media print {
  .no-print {
    display: none;
  }
  
  body {
    font-size: 12pt;
    line-height: 1.4;
    color: black;
    background: white;
  }
  
  a::after {
    content: " (" attr(href) ")";
  }
}`,
    explanation: `
      <h4>Common Breakpoints:</h4>
      <ul>
        <li><code>576px</code> - Small devices (phones)</li>
        <li><code>768px</code> - Medium devices (tablets)</li>
        <li><code>992px</code> - Large devices (desktops)</li>
        <li><code>1200px</code> - Extra large devices</li>
      </ul>
      
      <h4>Media Query Features:</h4>
      <ul>
        <li><code>min-width/max-width</code> - Viewport width</li>
        <li><code>orientation</code> - Portrait or landscape</li>
        <li><code>hover</code> - Hover capability</li>
        <li><code>prefers-color-scheme</code> - Dark/light mode</li>
      </ul>
      
      <h4>Responsive Units:</h4>
      <ul>
        <li><code>%</code> - Percentage of parent element</li>
        <li><code>em</code> - Relative to parent font-size</li>
        <li><code>rem</code> - Relative to root font-size</li>
        <li><code>vw/vh</code> - Viewport width/height percentage</li>
        <li><code>clamp()</code> - Minimum, preferred, maximum values</li>
      </ul>
      
      <h4>Responsive Strategies:</h4>
      <ul>
        <li><strong>Mobile First</strong> - Start with mobile styles, enhance for larger screens</li>
        <li><strong>Desktop First</strong> - Start with desktop styles, adapt for smaller screens</li>
        <li><strong>Fluid Layouts</strong> - Use relative units for flexibility</li>
        <li><strong>Breakpoint Systems</strong> - Consistent screen size categories</li>
      </ul>
    `
  },
  {
    id: 5,
    title: 'Animations & Transforms',
    duration: '30 min',
    difficulty: 'intermediate',
    completed: false,
    content: `
      <h3>CSS Animations and Transforms</h3>
      <p>CSS provides powerful tools for creating smooth animations, transitions, and transformations to enhance user experience.</p>
      
      <h4>Transforms</h4>
      <p>Transform properties allow you to visually manipulate elements by rotating, scaling, skewing, or translating them.</p>
      
      <h4>Transitions</h4>
      <p>Transitions enable smooth changes between different states of an element over a specified duration.</p>
      
      <h4>Animations</h4>
      <p>CSS animations provide more control than transitions, allowing you to create complex multi-step animations.</p>
    `,
    cssCode: `/* Transform Properties */
.transform-examples {
  /* 2D Transforms */
  transform: translateX(50px); /* Move along X-axis */
  transform: translateY(-20px); /* Move along Y-axis */
  transform: translate(50px, -20px); /* Move along X and Y */
  
  transform: scale(1.5); /* Scale uniformly */
  transform: scaleX(2); /* Scale horizontally */
  transform: scaleY(0.5); /* Scale vertically */
  transform: scale(1.2, 0.8); /* Scale X and Y separately */
  
  transform: rotate(45deg); /* Rotate clockwise */
  transform: rotate(-90deg); /* Rotate counter-clockwise */
  
  transform: skewX(20deg); /* Skew horizontally */
  transform: skewY(10deg); /* Skew vertically */
  transform: skew(20deg, 10deg); /* Skew both axes */
  
  /* Multiple transforms */
  transform: translate(50px, 50px) rotate(45deg) scale(1.2);
  
  /* 3D Transforms */
  transform: translateZ(100px);
  transform: translate3d(50px, 50px, 100px);
  transform: rotateX(45deg);
  transform: rotateY(30deg);
  transform: rotateZ(15deg);
  transform: perspective(500px) rotateX(45deg);
}

/* Transform Origin */
.transform-origin {
  transform-origin: center; /* Default */
  transform-origin: left top;
  transform-origin: 100px 200px; /* Custom coordinates */
  transform-origin: 50% 100%; /* Percentage based */
}

/* CSS Transitions */
.transition-basic {
  transition: all 0.3s ease;
  /* Shorthand: property duration timing-function delay */
}

.transition-detailed {
  transition-property: background-color, transform;
  transition-duration: 0.3s, 0.5s;
  transition-timing-function: ease-in-out, cubic-bezier(0.68, -0.55, 0.265, 1.55);
  transition-delay: 0s, 0.1s;
}

/* Transition Examples */
.button-hover {
  background-color: #3498db;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 4px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.button-hover:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.card-transition {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card-transition:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

/* CSS Animations */
@keyframes slideIn {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes bounce {
  0%, 20%, 53%, 80%, 100% {
    transform: translate3d(0, 0, 0);
  }
  40%, 43% {
    transform: translate3d(0, -30px, 0);
  }
  70% {
    transform: translate3d(0, -15px, 0);
  }
  90% {
    transform: translate3d(0, -4px, 0);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translate3d(0, 40px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

/* Animation Properties */
.animate-slide {
  animation: slideIn 0.6s ease-out;
  /* Shorthand: name duration timing-function delay iteration-count direction fill-mode */
}

.animate-bounce {
  animation: bounce 1s ease-in-out;
}

.animate-pulse {
  animation: pulse 2s infinite;
}

.animate-spin {
  animation: spin 1s linear infinite;
}

.animate-fade-up {
  animation: fadeInUp 0.8s ease-out both;
}

/* Detailed Animation Control */
.detailed-animation {
  animation-name: slideIn;
  animation-duration: 0.8s;
  animation-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  animation-delay: 0.2s;
  animation-iteration-count: 1;
  animation-direction: normal;
  animation-fill-mode: both;
  animation-play-state: running;
}

/* Animation Fill Modes */
.animate-forwards {
  animation-fill-mode: forwards; /* Keep end state */
}

.animate-backwards {
  animation-fill-mode: backwards; /* Apply start state before delay */
}

.animate-both {
  animation-fill-mode: both; /* Both forwards and backwards */
}

/* Practical Animation Examples */
.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.progress-bar {
  width: 100%;
  height: 4px;
  background-color: #ecf0f1;
  overflow: hidden;
}

.progress-bar::after {
  content: '';
  display: block;
  width: 100%;
  height: 100%;
  background-color: #2ecc71;
  animation: progress 2s ease-in-out infinite;
}

@keyframes progress {
  0% {
    transform: translateX(-100%);
  }
  50% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(100%);
  }
}

/* Hover Menu Animation */
.dropdown-menu {
  opacity: 0;
  transform: translateY(-10px);
  transition: opacity 0.3s ease, transform 0.3s ease;
  pointer-events: none;
}

.dropdown:hover .dropdown-menu {
  opacity: 1;
  transform: translateY(0);
  pointer-events: all;
}

/* Page Load Animations */
.page-load .hero {
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.page-load .feature {
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.page-load .cta {
  animation: fadeInUp 0.8s ease-out 0.6s both;
}

/* Reduced Motion Support */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}`,
    explanation: `
      <h4>Transform Functions:</h4>
      <ul>
        <li><code>translate()</code> - Move element</li>
        <li><code>scale()</code> - Resize element</li>
        <li><code>rotate()</code> - Rotate element</li>
        <li><code>skew()</code> - Skew/distort element</li>
        <li><code>matrix()</code> - Complex 2D transformations</li>
      </ul>
      
      <h4>Transition Properties:</h4>
      <ul>
        <li><code>transition-property</code> - Which properties to animate</li>
        <li><code>transition-duration</code> - How long transition takes</li>
        <li><code>transition-timing-function</code> - Speed curve of transition</li>
        <li><code>transition-delay</code> - When transition starts</li>
      </ul>
      
      <h4>Animation Properties:</h4>
      <ul>
        <li><code>animation-name</code> - Name of @keyframes rule</li>
        <li><code>animation-duration</code> - How long animation takes</li>
        <li><code>animation-timing-function</code> - Speed curve</li>
        <li><code>animation-delay</code> - When animation starts</li>
        <li><code>animation-iteration-count</code> - How many times to play</li>
        <li><code>animation-direction</code> - Normal, reverse, alternate</li>
        <li><code>animation-fill-mode</code> - Styles before/after animation</li>
        <li><code>animation-play-state</code> - Running or paused</li>
      </ul>
      
      <h4>Timing Functions:</h4>
      <ul>
        <li><code>ease</code> - Slow start, fast, slow end</li>
        <li><code>linear</code> - Same speed start to end</li>
        <li><code>ease-in</code> - Slow start</li>
        <li><code>ease-out</code> - Slow end</li>
        <li><code>ease-in-out</code> - Slow start and end</li>
        <li><code>cubic-bezier()</code> - Custom timing function</li>
      </ul>
    `
  }
]

export default function CSSLessonsSection() {
  const [lessons, setLessons] = useState([])
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [completedLessons, setCompletedLessons] = useState([])
  const [currentLesson, setCurrentLesson] = useState(1)
  const { t } = useTranslation()

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLessons(cssLessonsData)
    }, 500)
  }, [])

  const isLessonCompleted = (lessonId) => completedLessons.includes(lessonId)
  const isLessonUnlocked = (lessonId) => lessonId <= currentLesson

  const markLessonComplete = (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId])
      setCurrentLesson(Math.max(currentLesson, lessonId + 1))
    }
  }

  const getDifficultyColor = (difficulty) => {
    const colors = {
      beginner: 'bg-green-500',
      intermediate: 'bg-yellow-500',
      advanced: 'bg-red-500'
    }
    return colors[difficulty] || 'bg-gray-500'
  }

  const getDifficultyTextColor = (difficulty) => {
    const colors = {
      beginner: 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-900/30',
      intermediate: 'text-yellow-700 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900/30',
      advanced: 'text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-900/30'
    }
    return colors[difficulty] || 'text-gray-700 bg-gray-100 dark:text-gray-300 dark:bg-gray-800'
  }

  const completedCount = completedLessons.length
  const totalLessons = lessons.length
  const progress = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0

  return (
    <div className="space-y-6 p-4 dark:bg-gray-900 dark:text-gray-100 min-h-screen">
      {/* Progress Section */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold dark:text-white">{t('cssLearningProgress')}</h3>
          <span className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-sm font-medium border dark:border-gray-700">
            <Trophy className="w-4 h-4" />
            {completedCount}/{totalLessons} {t('completed')}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-2">
          <div 
            className="bg-purple-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {progress === 100 ? t('cssCourseCompleted') : t('keepGoingProgress', { progress: Math.round(progress) })}
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Lessons List */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="flex items-center gap-2 text-lg font-semibold dark:text-white">
                <Palette className="w-5 h-5" />
                {t('cssStylingCourse')}
              </h2>
            </div>
            <div className="p-4 space-y-2 max-h-[600px] overflow-y-auto">
              {lessons.map((lesson) => {
                const completed = isLessonCompleted(lesson.id)
                const unlocked = isLessonUnlocked(lesson.id)
                const selected = selectedLesson?.id === lesson.id

                return (
                  <motion.div
                    key={lesson.id}
                    whileHover={{ scale: unlocked ? 1.02 : 1 }}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selected 
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 dark:border-purple-400' 
                        : unlocked 
                          ? 'border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500 bg-white dark:bg-gray-800' 
                          : 'border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900'
                    } ${!unlocked && 'opacity-60'}`}
                    onClick={() => unlocked && setSelectedLesson(lesson)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {completed ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : unlocked ? (
                          <PlayCircle className="w-4 h-4 text-purple-500 dark:text-purple-400" />
                        ) : (
                          <Lock className="w-4 h-4 text-gray-400" />
                        )}
                        <span className="text-sm font-medium dark:text-gray-300">#{lesson.id}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${getDifficultyColor(lesson.difficulty)}`} />
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500 dark:text-gray-400">{lesson.duration}</span>
                      </div>
                    </div>
                    
                    <h4 className="font-semibold text-sm mb-1 dark:text-gray-200">{lesson.title}</h4>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getDifficultyTextColor(lesson.difficulty)}`}>
                      {t(lesson.difficulty)}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Lesson Content */}
        <div className="lg:col-span-3">
          {selectedLesson ? (
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-bold dark:text-white">
                    {t('lessonNumber', { number: selectedLesson.id })}: {selectedLesson.title}
                  </h1>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyTextColor(selectedLesson.difficulty)}`}>
                      {t(selectedLesson.difficulty)}
                    </span>
                    <span className="flex items-center gap-1 px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-full text-sm dark:text-gray-300">
                      <Clock className="w-3 h-3" />
                      {selectedLesson.duration}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Lesson Content */}
                <div 
                  className="prose max-w-none dark:prose-invert"
                  dangerouslySetInnerHTML={{ __html: selectedLesson.content }}
                />

                {/* CSS Code Example */}
                {selectedLesson.cssCode && (
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center space-x-2 dark:text-white">
                      <Code className="w-4 h-4" />
                      <span>{t('cssCodeExample')}</span>
                    </h4>
                    <pre className="bg-gray-900 dark:bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm border dark:border-gray-700">
                      <code>{selectedLesson.cssCode}</code>
                    </pre>
                  </div>
                )}

                {/* Explanation */}
                {selectedLesson.explanation && (
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center space-x-2 dark:text-white">
                      <FileText className="w-4 h-4" />
                      <span>{t('keyPropertiesConcepts')}</span>
                    </h4>
                    <div 
                      className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800 prose prose-sm max-w-none dark:prose-invert"
                      dangerouslySetInnerHTML={{ __html: selectedLesson.explanation }}
                    />
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
                  <button
                    className={`px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg font-medium dark:text-gray-300 ${
                      selectedLesson.id === 1 
                        ? 'opacity-50 cursor-not-allowed' 
                        : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                    disabled={selectedLesson.id === 1}
                    onClick={() => {
                      const prev = lessons.find(l => l.id === selectedLesson.id - 1)
                      setSelectedLesson(prev)
                    }}
                  >
                    {t('previous')}
                  </button>

                  <button
                    onClick={() => markLessonComplete(selectedLesson.id)}
                    disabled={isLessonCompleted(selectedLesson.id)}
                    className={`px-4 py-2 rounded-lg font-medium text-white ${
                      isLessonCompleted(selectedLesson.id)
                        ? 'bg-green-600 cursor-not-allowed'
                        : 'bg-green-600 hover:bg-green-700'
                    }`}
                  >
                    {isLessonCompleted(selectedLesson.id) ? (
                      <span className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        {t('completed')}
                      </span>
                    ) : (
                      t('markComplete')
                    )}
                  </button>

                  <button
                    disabled={selectedLesson.id === lessons.length}
                    onClick={() => {
                      const next = lessons.find(l => l.id === selectedLesson.id + 1)
                      if (next && isLessonUnlocked(next.id)) {
                        setSelectedLesson(next)
                      }
                    }}
                    className={`px-4 py-2 rounded-lg font-medium text-white flex items-center gap-2 ${
                      selectedLesson.id === lessons.length
                        ? 'bg-purple-400 cursor-not-allowed'
                        : 'bg-purple-600 hover:bg-purple-700'
                    }`}
                  >
                    {t('nextLesson')}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            // Empty state
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm h-[400px] flex items-center justify-center">
              <div className="text-center text-gray-500 dark:text-gray-400">
                <Palette className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2 dark:text-white">{t('welcomeToCssCourse')}</h3>
                <p className="mb-4">{t('cssCourseDescription')}</p>
                <button 
                  onClick={() => setSelectedLesson(lessons[0])}
                  disabled={lessons.length === 0}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t('startFirstLesson')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}