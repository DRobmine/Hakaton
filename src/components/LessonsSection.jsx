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
  Moon,
  Sun
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

// HTML Elements focused lessons data
const lessonsData = [
  {
    id: 1,
    title: 'Text Elements',
    duration: '15 min',
    difficulty: 'beginner',
    completed: false,
    content: `
      <h3 class="text-blue-400">Text Formatting Elements</h3>
      <p class="text-gray-300">HTML provides various elements to structure and format text content on web pages.</p>
      
      <h4 class="text-green-400">Heading Elements (h1-h6)</h4>
      <p class="text-gray-300">Headings define the structure and hierarchy of your content. Use them in order from h1 (most important) to h6 (least important).</p>
      
      <h4 class="text-green-400">Paragraphs and Text Formatting</h4>
      <p class="text-gray-300">Use paragraphs to group related text, and formatting elements to emphasize important content.</p>
    `,
    htmlCode: `<!DOCTYPE html>
<html>
<head>
    <title>Text Elements Example</title>
</head>
<body>
    <!-- Headings -->
    <h1>Main Heading (h1)</h1>
    <h2>Section Heading (h2)</h2>
    <h3>Subsection Heading (h3)</h3>
    
    <!-- Paragraphs -->
    <p>This is a regular paragraph. It contains multiple sentences and will wrap automatically when it reaches the end of the line.</p>
    
    <!-- Text Formatting -->
    <p>
        <strong>This text is bold and important.</strong><br>
        <em>This text is italicized for emphasis.</em><br>
        <u>This text is underlined.</u><br>
        <mark>This text is highlighted.</mark><br>
        <small>This text is smaller.</small><br>
        <del>This text is deleted.</del><br>
        <ins>This text is inserted.</ins>
    </p>
    
    <!-- Line breaks and horizontal rule -->
    <p>First line<br>Second line with manual break</p>
    <hr>
    <p>Content after horizontal rule</p>
    
    <!-- Blockquote -->
    <blockquote>
        This is a blockquote. It's used for quoting content from another source.
        <cite>- Source Name</cite>
    </blockquote>
    
    <!-- Preformatted text -->
    <pre>
This text preserves
whitespace and line breaks
exactly as written.
    </pre>
    
    <!-- Code element -->
    <p>Use <code>&lt;code&gt;</code> element for inline code snippets.</p>
</body>
</html>`,
    explanation: `
      <h4 class="text-purple-400">Key Text Elements:</h4>
      <ul class="text-gray-300">
        <li><code class="bg-gray-700 px-1 rounded">&lt;h1&gt;-&lt;h6&gt;</code> - Headings (h1 is most important)</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;p&gt;</code> - Paragraphs for text blocks</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;strong&gt;</code> - Important text (bold)</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;em&gt;</code> - Emphasized text (italic)</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;br&gt;</code> - Line break (self-closing)</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;hr&gt;</code> - Horizontal rule (self-closing)</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;blockquote&gt;</code> - Block quotation</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;pre&gt;</code> - Preformatted text</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;code&gt;</code> - Inline code</li>
      </ul>
    `
  },
  {
    id: 2,
    title: 'Lists & Structure',
    duration: '20 min',
    difficulty: 'beginner',
    completed: false,
    content: `
      <h3 class="text-blue-400">List Elements</h3>
      <p class="text-gray-300">HTML provides three types of lists to organize content: unordered lists (bulleted), ordered lists (numbered), and description lists.</p>
      
      <h4 class="text-green-400">List Types and Usage</h4>
      <p class="text-gray-300">Each list type serves a different purpose. Choose the appropriate list based on your content structure.</p>
      
      <h4 class="text-green-400">Nesting Lists</h4>
      <p class="text-gray-300">You can nest lists within lists to create complex hierarchical structures.</p>
    `,
    htmlCode: `<!DOCTYPE html>
<html>
<head>
    <title>List Elements Example</title>
</head>
<body>
    <h1>HTML Lists</h1>
    
    <!-- Unordered List (Bulleted) -->
    <h2>Unordered List</h2>
    <ul>
        <li>First item</li>
        <li>Second item</li>
        <li>Third item</li>
    </ul>
    
    <!-- Ordered List (Numbered) -->
    <h2>Ordered List</h2>
    <ol>
        <li>First step</li>
        <li>Second step</li>
        <li>Third step</li>
    </ol>
    
    <!-- Description List -->
    <h2>Description List</h2>
    <dl>
        <dt>HTML</dt>
        <dd>HyperText Markup Language - structures web content</dd>
        
        <dt>CSS</dt>
        <dd>Cascading Style Sheets - styles web content</dd>
        
        <dt>JavaScript</dt>
        <dd>Programming language - adds interactivity to web pages</dd>
    </dl>
    
    <!-- Nested Lists -->
    <h2>Nested List Example</h2>
    <ul>
        <li>Main Category 1
            <ul>
                <li>Subcategory 1.1</li>
                <li>Subcategory 1.2</li>
            </ul>
        </li>
        <li>Main Category 2
            <ol>
                <li>Step 2.1</li>
                <li>Step 2.2</li>
            </ol>
        </li>
    </ul>
    
    <!-- List with different styles -->
    <h2>Styled Lists</h2>
    <ul style="list-style-type: square;">
        <li>Square bullet item</li>
        <li>Another square item</li>
    </ul>
    
    <ol type="A">
        <li>Uppercase letters</li>
        <li>Second item</li>
    </ol>
    
    <ol type="I">
        <li>Roman numerals</li>
        <li>Second Roman item</li>
    </ol>
</body>
</html>`,
    explanation: `
      <h4 class="text-purple-400">List Elements:</h4>
      <ul class="text-gray-300">
        <li><code class="bg-gray-700 px-1 rounded">&lt;ul&gt;</code> - Unordered list (bullets)</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;ol&gt;</code> - Ordered list (numbers/letters)</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;li&gt;</code> - List item (used in both ul and ol)</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;dl&gt;</code> - Description list</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;dt&gt;</code> - Description term</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;dd&gt;</code> - Description definition</li>
      </ul>
      
      <h4 class="text-purple-400">Ordered List Attributes:</h4>
      <ul class="text-gray-300">
        <li><code class="bg-gray-700 px-1 rounded">type="1"</code> - Numbers (default)</li>
        <li><code class="bg-gray-700 px-1 rounded">type="A"</code> - Uppercase letters</li>
        <li><code class="bg-gray-700 px-1 rounded">type="a"</code> - Lowercase letters</li>
        <li><code class="bg-gray-700 px-1 rounded">type="I"</code> - Uppercase Roman numerals</li>
        <li><code class="bg-gray-700 px-1 rounded">type="i"</code> - Lowercase Roman numerals</li>
        <li><code class="bg-gray-700 px-1 rounded">start="5"</code> - Start from number 5</li>
      </ul>
    `
  },
  {
    id: 3,
    title: 'Links & Media',
    duration: '25 min',
    difficulty: 'beginner',
    completed: false,
    content: `
      <h3 class="text-blue-400">Hyperlinks and Media Elements</h3>
      <p class="text-gray-300">Links connect web pages together, while media elements allow you to embed images, audio, and video content.</p>
      
      <h4 class="text-green-400">Anchor Elements</h4>
      <p class="text-gray-300">The <code class="bg-gray-700 px-1 rounded">&lt;a&gt;</code> element creates hyperlinks to other pages, files, or locations within the same page.</p>
      
      <h4 class="text-green-400">Media Elements</h4>
      <p class="text-gray-300">HTML provides elements to embed images, audio, and video content directly into web pages.</p>
    `,
    htmlCode: `<!DOCTYPE html>
<html>
<head>
    <title>Links & Media Example</title>
</head>
<body>
    <h1>Links and Media</h1>
    
    <!-- Basic Links -->
    <h2>Basic Links</h2>
    <p>
        <a href="https://www.example.com">Visit Example.com</a><br>
        <a href="about.html">Go to About Page</a><br>
        <a href="documents/file.pdf" download>Download PDF</a>
    </p>
    
    <!-- Links with Targets -->
    <h2>Link Targets</h2>
    <p>
        <a href="https://www.google.com" target="_blank">Open in New Tab</a><br>
        <a href="#section1">Jump to Section 1 (same page)</a>
    </p>
    
    <!-- Email and Phone Links -->
    <h2>Special Links</h2>
    <p>
        <a href="mailto:hello@example.com">Send Email</a><br>
        <a href="tel:+1234567890">Call Us</a>
    </p>
    
    <!-- Images -->
    <h2>Images</h2>
    <img src="https://via.placeholder.com/400x200" 
         alt="Placeholder image 400x200 pixels"
         width="400" 
         height="200">
    
    <!-- Image as Link -->
    <a href="https://example.com">
        <img src="https://via.placeholder.com/200x100" 
             alt="Clickable placeholder image"
             width="200"
             height="100">
    </a>
    
    <!-- Figure with Caption -->
    <figure>
        <img src="https://via.placeholder.com/300x150" 
             alt="Example figure image"
             width="300"
             height="150">
        <figcaption>This is a caption for the image above</figcaption>
    </figure>
    
    <!-- Audio -->
    <h2>Audio</h2>
    <audio controls>
        <source src="audio.mp3" type="audio/mpeg">
        <source src="audio.ogg" type="audio/ogg">
        Your browser does not support the audio element.
    </audio>
    
    <!-- Video -->
    <h2>Video</h2>
    <video width="400" controls poster="thumbnail.jpg">
        <source src="video.mp4" type="video/mp4">
        <source src="video.webm" type="video/webm">
        Your browser does not support the video element.
    </video>
    
    <!-- Anchor Section -->
    <h2 id="section1">Section 1</h2>
    <p>This is the section we can jump to using anchor links.</p>
    <a href="#">Back to Top</a>
</body>
</html>`,
    explanation: `
      <h4 class="text-purple-400">Link Elements:</h4>
      <ul class="text-gray-300">
        <li><code class="bg-gray-700 px-1 rounded">&lt;a&gt;</code> - Anchor element for hyperlinks</li>
        <li><code class="bg-gray-700 px-1 rounded">href</code> - Destination URL or anchor</li>
        <li><code class="bg-gray-700 px-1 rounded">target="_blank"</code> - Opens link in new tab</li>
        <li><code class="bg-gray-700 px-1 rounded">download</code> - Downloads the linked file</li>
      </ul>
      
      <h4 class="text-purple-400">Media Elements:</h4>
      <ul class="text-gray-300">
        <li><code class="bg-gray-700 px-1 rounded">&lt;img&gt;</code> - Embeds images (self-closing)</li>
        <li><code class="bg-gray-700 px-1 rounded">src</code> - Image source URL</li>
        <li><code class="bg-gray-700 px-1 rounded">alt</code> - Alternative text (required for accessibility)</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;audio&gt;</code> - Embeds audio content</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;video&gt;</code> - Embeds video content</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;figure&gt;</code> - Container for media with caption</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;figcaption&gt;</code> - Caption for figure</li>
        <li><code class="bg-gray-700 px-1 rounded">controls</code> - Shows media controls</li>
      </ul>
    `
  },
  {
    id: 4,
    title: 'Tables & Data',
    duration: '20 min',
    difficulty: 'intermediate',
    completed: false,
    content: `
      <h3 class="text-blue-400">Table Elements</h3>
      <p class="text-gray-300">HTML tables are used to display tabular data in rows and columns. They should be used for data presentation, not for page layout.</p>
      
      <h4 class="text-green-400">Table Structure</h4>
      <p class="text-gray-300">Tables consist of rows (<code class="bg-gray-700 px-1 rounded">&lt;tr&gt;</code>) containing cells (<code class="bg-gray-700 px-1 rounded">&lt;td&gt;</code> for data, <code class="bg-gray-700 px-1 rounded">&lt;th&gt;</code> for headers).</p>
      
      <h4 class="text-green-400">Table Accessibility</h4>
      <p class="text-gray-300">Use proper table structure with headers and captions to make tables accessible to screen readers.</p>
    `,
    htmlCode: `<!DOCTYPE html>
<html>
<head>
    <title>Table Elements Example</title>
    <style>
        table { border-collapse: collapse; width: 100%; margin: 10px 0; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        caption { font-weight: bold; margin-bottom: 10px; }
    </style>
</head>
<body>
    <h1>HTML Tables</h1>
    
    <!-- Basic Table -->
    <h2>Basic Table</h2>
    <table>
        <tr>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
        </tr>
        <tr>
            <td>John Doe</td>
            <td>25</td>
            <td>New York</td>
        </tr>
        <tr>
            <td>Jane Smith</td>
            <td>30</td>
            <td>London</td>
        </tr>
    </table>
    
    <!-- Table with Header, Body, and Footer -->
    <h2>Structured Table</h2>
    <table>
        <caption>Employee Information</caption>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Salary</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>001</td>
                <td>Alice Johnson</td>
                <td>Engineering</td>
                <td>$75,000</td>
            </tr>
            <tr>
                <td>002</td>
                <td>Bob Wilson</td>
                <td>Marketing</td>
                <td>$65,000</td>
            </tr>
            <tr>
                <td>003</td>
                <td>Carol Davis</td>
                <td>Engineering</td>
                <td>$80,000</td>
            </tr>
        </tbody>
        <tfoot>
            <tr>
                <td colspan="3">Total Employees</td>
                <td>3</td>
            </tr>
        </tfoot>
    </table>
    
    <!-- Complex Table with Rowspan and Colspan -->
    <h2>Complex Table</h2>
    <table>
        <caption>Class Schedule</caption>
        <thead>
            <tr>
                <th>Time</th>
                <th>Monday</th>
                <th>Tuesday</th>
                <th>Wednesday</th>
                <th>Thursday</th>
                <th>Friday</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>9:00-10:00</td>
                <td rowspan="2">Math</td>
                <td>Science</td>
                <td rowspan="2">Math</td>
                <td>Science</td>
                <td>Art</td>
            </tr>
            <tr>
                <td>10:00-11:00</td>
                <td>History</td>
                <td>History</td>
                <td>Music</td>
            </tr>
            <tr>
                <td>11:00-12:00</td>
                <td colspan="5" style="text-align: center;">Lunch Break</td>
            </tr>
        </tbody>
    </table>
    
    <!-- Table with Scope Attribute -->
    <h2>Accessible Table</h2>
    <table>
        <caption>Product Inventory</caption>
        <thead>
            <tr>
                <th scope="col">Product</th>
                <th scope="col">Category</th>
                <th scope="col">Price</th>
                <th scope="col">Stock</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <th scope="row">Laptop</th>
                <td>Electronics</td>
                <td>$999</td>
                <td>15</td>
            </tr>
            <tr>
                <th scope="row">Desk Chair</th>
                <td>Furniture</td>
                <td>$199</td>
                <td>8</td>
            </tr>
        </tbody>
    </table>
</body>
</html>`,
    explanation: `
      <h4 class="text-purple-400">Table Elements:</h4>
      <ul class="text-gray-300">
        <li><code class="bg-gray-700 px-1 rounded">&lt;table&gt;</code> - Defines the table</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;caption&gt;</code> - Table title/description</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;thead&gt;</code> - Table header group</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;tbody&gt;</code> - Table body group</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;tfoot&gt;</code> - Table footer group</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;tr&gt;</code> - Table row</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;th&gt;</code> - Table header cell</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;td&gt;</code> - Table data cell</li>
      </ul>
      
      <h4 class="text-purple-400">Table Attributes:</h4>
      <ul class="text-gray-300">
        <li><code class="bg-gray-700 px-1 rounded">colspan</code> - Number of columns a cell spans</li>
        <li><code class="bg-gray-700 px-1 rounded">rowspan</code> - Number of rows a cell spans</li>
        <li><code class="bg-gray-700 px-1 rounded">scope</code> - Defines header scope (col, row)</li>
        <li><code class="bg-gray-700 px-1 rounded">border</code> - Table border (use CSS instead)</li>
      </ul>
    `
  },
  {
    id: 5,
    title: 'Forms & Input',
    duration: '30 min',
    difficulty: 'intermediate',
    completed: false,
    content: `
      <h3 class="text-blue-400">Form Elements</h3>
      <p class="text-gray-300">HTML forms allow users to enter data that can be sent to a server for processing. They contain various input elements for different types of data.</p>
      
      <h4 class="text-green-400">Form Structure</h4>
      <p class="text-gray-300">Forms are created with the <code class="bg-gray-700 px-1 rounded">&lt;form&gt;</code> element and contain various input elements, labels, and buttons.</p>
      
      <h4 class="text-green-400">Input Types</h4>
      <p class="text-gray-300">HTML5 introduced many new input types that provide better user experience and validation.</p>
    `,
    htmlCode: `<!DOCTYPE html>
<html>
<head>
    <title>Form Elements Example</title>
    <style>
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input, select, textarea { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
        fieldset { border: 1px solid #ddd; padding: 15px; margin: 10px 0; }
        legend { font-weight: bold; padding: 0 10px; }
        .radio-group, .checkbox-group { display: flex; gap: 15px; margin: 10px 0; }
    </style>
</head>
<body>
    <h1>HTML Forms</h1>
    
    <!-- Basic Form -->
    <h2>Contact Form</h2>
    <form action="/submit" method="POST">
        <!-- Text Input -->
        <div class="form-group">
            <label for="name">Full Name:</label>
            <input type="text" id="name" name="name" required placeholder="Enter your full name">
        </div>
        
        <!-- Email Input -->
        <div class="form-group">
            <label for="email">Email Address:</label>
            <input type="email" id="email" name="email" required placeholder="your@email.com">
        </div>
        
        <!-- Password -->
        <div class="form-group">
            <label for="password">Password:</label>
            <input type="password" id="password" name="password" required minlength="8">
        </div>
        
        <!-- Telephone -->
        <div class="form-group">
            <label for="phone">Phone Number:</label>
            <input type="tel" id="phone" name="phone" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" placeholder="123-456-7890">
        </div>
        
        <!-- Textarea -->
        <div class="form-group">
            <label for="message">Message:</label>
            <textarea id="message" name="message" rows="4" placeholder="Enter your message here..."></textarea>
        </div>
        
        <!-- Select Dropdown -->
        <div class="form-group">
            <label for="country">Country:</label>
            <select id="country" name="country">
                <option value="">Select a country</option>
                <option value="us">United States</option>
                <option value="ca">Canada</option>
                <option value="uk">United Kingdom</option>
                <option value="au">Australia</option>
            </select>
        </div>
        
        <!-- Radio Buttons -->
        <fieldset>
            <legend>Gender:</legend>
            <div class="radio-group">
                <label>
                    <input type="radio" name="gender" value="male"> Male
                </label>
                <label>
                    <input type="radio" name="gender" value="female"> Female
                </label>
                <label>
                    <input type="radio" name="gender" value="other"> Other
                </label>
            </div>
        </fieldset>
        
        <!-- Checkboxes -->
        <fieldset>
            <legend>Interests:</legend>
            <div class="checkbox-group">
                <label>
                    <input type="checkbox" name="interests" value="web"> Web Development
                </label>
                <label>
                    <input type="checkbox" name="interests" value="mobile"> Mobile Development
                </label>
                <label>
                    <input type="checkbox" name="interests" value="ai"> AI & Machine Learning
                </label>
            </div>
        </fieldset>
        
        <!-- File Upload -->
        <div class="form-group">
            <label for="resume">Upload Resume:</label>
            <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx">
        </div>
        
        <!-- Range Slider -->
        <div class="form-group">
            <label for="volume">Volume Level:</label>
            <input type="range" id="volume" name="volume" min="0" max="100" value="50">
        </div>
        
        <!-- Date and Time -->
        <div class="form-group">
            <label for="birthdate">Birth Date:</label>
            <input type="date" id="birthdate" name="birthdate">
        </div>
        
        <div class="form-group">
            <label for="appointment">Appointment Time:</label>
            <input type="datetime-local" id="appointment" name="appointment">
        </div>
        
        <!-- Color Picker -->
        <div class="form-group">
            <label for="favcolor">Favorite Color:</label>
            <input type="color" id="favcolor" name="favcolor" value="#3498db">
        </div>
        
        <!-- Buttons -->
        <div class="form-group">
            <button type="submit">Submit Form</button>
            <button type="reset">Reset Form</button>
            <button type="button">Regular Button</button>
        </div>
    </form>
    
    <!-- Search Form -->
    <h2>Search Form</h2>
    <form action="/search" method="GET">
        <input type="search" name="q" placeholder="Search...">
        <button type="submit">Search</button>
    </form>
</body>
</html>`,
    explanation: `
      <h4 class="text-purple-400">Form Elements:</h4>
      <ul class="text-gray-300">
        <li><code class="bg-gray-700 px-1 rounded">&lt;form&gt;</code> - Container for form elements</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;input&gt;</code> - Various input types</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;label&gt;</code> - Label for form controls</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;textarea&gt;</code> - Multi-line text input</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;select&gt;</code> - Dropdown list</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;option&gt;</code> - Option in dropdown</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;fieldset&gt;</code> - Groups related form elements</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;legend&gt;</code> - Caption for fieldset</li>
        <li><code class="bg-gray-700 px-1 rounded">&lt;button&gt;</code> - Clickable button</li>
      </ul>
      
      <h4 class="text-purple-400">Common Input Types:</h4>
      <ul class="text-gray-300">
        <li><code class="bg-gray-700 px-1 rounded">text</code> - Single-line text input</li>
        <li><code class="bg-gray-700 px-1 rounded">email</code> - Email address with validation</li>
        <li><code class="bg-gray-700 px-1 rounded">password</code> - Masked password input</li>
        <li><code class="bg-gray-700 px-1 rounded">tel</code> - Telephone number</li>
        <li><code class="bg-gray-700 px-1 rounded">number</code> - Numeric input</li>
        <li><code class="bg-gray-700 px-1 rounded">date</code> - Date picker</li>
        <li><code class="bg-gray-700 px-1 rounded">file</code> - File upload</li>
        <li><code class="bg-gray-700 px-1 rounded">radio</code> - Radio buttons</li>
        <li><code class="bg-gray-700 px-1 rounded">checkbox</code> - Checkboxes</li>
        <li><code class="bg-gray-700 px-1 rounded">range</code> - Slider control</li>
        <li><code class="bg-gray-700 px-1 rounded">color</code> - Color picker</li>
        <li><code class="bg-gray-700 px-1 rounded">search</code> - Search field</li>
      </ul>
      
      <h4 class="text-purple-400">Form Attributes:</h4>
      <ul class="text-gray-300">
        <li><code class="bg-gray-700 px-1 rounded">required</code> - Makes field mandatory</li>
        <li><code class="bg-gray-700 px-1 rounded">placeholder</code> - Hint text</li>
        <li><code class="bg-gray-700 px-1 rounded">pattern</code> - Validation pattern</li>
        <li><code class="bg-gray-700 px-1 rounded">minlength/maxlength</code> - Text length limits</li>
        <li><code class="bg-gray-700 px-1 rounded">min/max</code> - Number/date range limits</li>
        <li><code class="bg-gray-700 px-1 rounded">accept</code> - Allowed file types</li>
      </ul>
    `
  }
]

export default function LessonsSection() {
  const [lessons, setLessons] = useState([])
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [completedLessons, setCompletedLessons] = useState([])
  const [currentLesson, setCurrentLesson] = useState(1)
  const [darkMode, setDarkMode] = useState(true)
  const { t } = useTranslation()

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLessons(lessonsData)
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
      beginner: darkMode ? 'bg-green-600' : 'bg-green-500',
      intermediate: darkMode ? 'bg-yellow-600' : 'bg-yellow-500',
      advanced: darkMode ? 'bg-red-600' : 'bg-red-500'
    }
    return colors[difficulty] || (darkMode ? 'bg-gray-600' : 'bg-gray-500')
  }

  const getDifficultyTextColor = (difficulty) => {
    const colors = {
      beginner: darkMode ? 'text-green-300 bg-green-900' : 'text-green-700 bg-green-100',
      intermediate: darkMode ? 'text-yellow-300 bg-yellow-900' : 'text-yellow-700 bg-yellow-100',
      advanced: darkMode ? 'text-red-300 bg-red-900' : 'text-red-700 bg-red-100'
    }
    return colors[difficulty] || (darkMode ? 'text-gray-300 bg-gray-700' : 'text-gray-700 bg-gray-100')
  }

  const completedCount = completedLessons.length
  const totalLessons = lessons.length
  const progress = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header with Dark Mode Toggle */}
      <div className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">{t('htmlElementsCourse')}</h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors ${
                darkMode 
                  ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400' 
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-4 space-y-6">
        {/* Progress Section */}
        <div className={`rounded-lg p-6 border ${
          darkMode 
            ? 'bg-gradient-to-r from-gray-800 to-gray-700 border-gray-700' 
            : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">{t('learningProgress')}</h3>
            <span className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${
              darkMode 
                ? 'bg-gray-700 border-gray-600' 
                : 'bg-white border-gray-300'
            }`}>
              <Trophy className="w-4 h-4" />
              {completedCount}/{totalLessons} {t('completed')}
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className={`w-full rounded-full h-3 mb-2 ${
            darkMode ? 'bg-gray-700' : 'bg-gray-200'
          }`}>
            <div 
              className="bg-blue-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {progress === 100 ? t('courseCompleted') : t('keepGoingProgress', { progress: Math.round(progress) })}
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Lessons List */}
          <div className="lg:col-span-1">
            <div className={`rounded-lg shadow-sm border ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <div className={`p-4 border-b ${
                darkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <h2 className="flex items-center gap-2 text-lg font-semibold">
                  <BookOpen className="w-5 h-5" />
                  {t('courseContent')}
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
                          ? darkMode 
                            ? 'border-blue-500 bg-blue-900' 
                            : 'border-blue-500 bg-blue-50'
                          : unlocked 
                            ? darkMode
                              ? 'border-gray-700 hover:border-blue-400 bg-gray-800'
                              : 'border-gray-200 hover:border-blue-300 bg-white'
                            : darkMode
                              ? 'border-gray-800 bg-gray-900'
                              : 'border-gray-100 bg-gray-50'
                      } ${!unlocked && 'opacity-60'}`}
                      onClick={() => unlocked && setSelectedLesson(lesson)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {completed ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : unlocked ? (
                            <PlayCircle className="w-4 h-4 text-blue-500" />
                          ) : (
                            <Lock className="w-4 h-4 text-gray-500" />
                          )}
                          <span className="text-sm font-medium">#{lesson.id}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getDifficultyColor(lesson.difficulty)}`} />
                          <Clock className={`w-3 h-3 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                          <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{lesson.duration}</span>
                        </div>
                      </div>
                      
                      <h4 className="font-semibold text-sm mb-1">{lesson.title}</h4>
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
              <div className={`rounded-lg shadow-sm border ${
                darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <div className={`p-6 border-b ${
                  darkMode ? 'border-gray-700' : 'border-gray-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">
                      {t('lessonNumber', { number: selectedLesson.id })}: {selectedLesson.title}
                    </h1>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyTextColor(selectedLesson.difficulty)}`}>
                        {t(selectedLesson.difficulty)}
                      </span>
                      <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm border ${
                        darkMode ? 'border-gray-600' : 'border-gray-300'
                      }`}>
                        <Clock className="w-3 h-3" />
                        {selectedLesson.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Lesson Content */}
                  <div 
                    className="prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: selectedLesson.content }}
                  />

                  {/* HTML Code Example */}
                  {selectedLesson.htmlCode && (
                    <div className="space-y-3">
                      <h4 className="font-semibold flex items-center space-x-2">
                        <Code className="w-4 h-4" />
                        <span>{t('htmlCodeExample')}</span>
                      </h4>
                      <pre className={`p-4 rounded-lg overflow-x-auto text-sm border ${
                        darkMode 
                          ? 'bg-gray-900 text-gray-100 border-gray-700' 
                          : 'bg-gray-900 text-gray-100 border-gray-300'
                      }`}>
                        <code>{selectedLesson.htmlCode}</code>
                      </pre>
                    </div>
                  )}

                  {/* Explanation */}
                  {selectedLesson.explanation && (
                    <div className="space-y-3">
                      <h4 className="font-semibold flex items-center space-x-2">
                        <FileText className="w-4 h-4" />
                        <span>{t('keyElementsAttributes')}</span>
                      </h4>
                      <div 
                        className={`p-4 rounded-lg border prose prose-sm max-w-none ${
                          darkMode 
                            ? 'bg-blue-900 border-blue-700' 
                            : 'bg-blue-50 border-blue-200'
                        }`}
                        dangerouslySetInnerHTML={{ __html: selectedLesson.explanation }}
                      />
                    </div>
                  )}

                  {/* Actions */}
                  <div className={`flex items-center justify-between pt-6 border-t ${
                    darkMode ? 'border-gray-700' : 'border-gray-200'
                  }`}>
                    <button
                      className={`px-4 py-2 rounded-lg font-medium ${
                        selectedLesson.id === 1 
                          ? 'opacity-50 cursor-not-allowed' 
                          : darkMode
                            ? 'border border-gray-600 hover:bg-gray-700'
                            : 'border border-gray-300 hover:bg-gray-50'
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
                          ? 'bg-green-700 cursor-not-allowed'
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
                          ? 'bg-blue-500 cursor-not-allowed'
                          : 'bg-blue-600 hover:bg-blue-700'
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
              <div className={`rounded-lg shadow-sm border h-[400px] flex items-center justify-center ${
                darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <div className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  <BookOpen className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{t('welcomeToHtmlCourse')}</h3>
                  <p className="mb-4">{t('htmlCourseDescription')}</p>
                  <button 
                    onClick={() => setSelectedLesson(lessons[0])}
                    disabled={lessons.length === 0}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {t('startFirstLesson')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}