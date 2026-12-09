import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

const csvEscape = (value) => {
  const str = String(value ?? '').replace(/\r?\n/g, ' ');
  return `"${str.replace(/"/g, '""')}"`;
};

app.post('/api/contact', (req, res) => {
  try {
    const { name = '', email = '', service = 'General Inquiry', message = '' } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }

    const serverDir = path.resolve('server');
    const csvPath = path.join(serverDir, 'contact-messages.csv');
    fs.mkdirSync(serverDir, { recursive: true });

    if (!fs.existsSync(csvPath)) {
      const header = ['Submitted At', 'Name', 'Email', 'Service', 'Message'].join(',') + '\n';
      fs.writeFileSync(csvPath, header, 'utf8');
    }

    const row = [new Date().toISOString(), name, email, service, message].map(csvEscape).join(',') + '\n';
    fs.appendFileSync(csvPath, row, 'utf8');

    return res.status(200).json({ success: true, message: 'Message stored in contact-messages.csv' });
  } catch (err) {
    console.error('Failed to store contact message:', err);
    return res.status(500).json({ success: false, message: 'Failed to store contact message.' });
  }
});

app.post('/api/careers/apply', (req, res) => {
  try {
    const {
      role = 'Product Management Intern',
      fullName = '',
      email = '',
      phone = '',
      city = '',
      education = '',
      availability = '',
      portfolioUrl = '',
      coverNote = '',
      resumeName = '',
      resumeBase64 = '',
    } = req.body || {};

    if (!fullName || !email || !phone) {
      return res.status(400).json({ success: false, message: 'Name, email, and phone are required.' });
    }

    const serverDir = path.resolve('server');
    const resumesDir = path.join(serverDir, 'resumes');
    const csvPath = path.join(serverDir, 'internship-applications.csv');

    fs.mkdirSync(resumesDir, { recursive: true });

    let savedResumePath = '';
    if (resumeBase64 && resumeName) {
      const safeName = `${Date.now()}_${path.basename(resumeName).replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      savedResumePath = path.join(resumesDir, safeName);
      fs.writeFileSync(savedResumePath, Buffer.from(resumeBase64, 'base64'));
    }

    if (!fs.existsSync(csvPath)) {
      const header = [
        'Submitted At',
        'Role',
        'Full Name',
        'Email',
        'Phone',
        'City',
        'Education',
        'Availability',
        'Portfolio URL',
        'Cover Note',
        'Resume File',
      ].join(',') + '\n';
      fs.writeFileSync(csvPath, header, 'utf8');
    }

    const row = [
      new Date().toISOString(),
      role,
      fullName,
      email,
      phone,
      city,
      education,
      availability,
      portfolioUrl,
      coverNote,
      savedResumePath ? path.basename(savedResumePath) : resumeName,
    ]
      .map(csvEscape)
      .join(',') + '\n';

    fs.appendFileSync(csvPath, row, 'utf8');

    return res.status(200).json({
      success: true,
      message: 'Application stored in internship-applications.csv',
    });
  } catch (err) {
    console.error('Failed to store internship application:', err);
    return res.status(500).json({ success: false, message: 'Failed to store application.' });
  }
});

// Mock Data Routes
app.get('/api/services', (req, res) => {
  const services = [
    {
      title: "Web Development",
      description: "Crafting scalable, high-performance web applications using modern architectures. From responsive landing pages to complex enterprise solutions, I deliver clean, maintainable code that drives business growth."
    },
    {
      title: "App Development",
      description: "Engineering intuitive, cross-platform mobile experiences. utilizing React Native to build robust applications that provide seamless user interactions across Android and iOS ecosystems."
    },
    {
      title: "Content Creation",
      description: "Producing high-impact technical content that resonates with audiences. Specialized in breaking down complex concepts into engaging, digestible media formats for diverse platforms."
    },
    {
      title: "Video Editing",
      description: "Transforming raw footage into cinematic narratives. Expert in color grading, sound design, and pacing to create visually stunning stories that captivate viewers and enhance brand identity."
    },
    {
      title: "VFX & Animations",
      description: "Designing immersive visual experiences. Leveraging 3D tools and motion graphics to add depth, realism, and dynamic flair to digital interfaces and video productions."
    },
    {
      title: "Page Automation",
      description: "Streamlining operations through intelligent automation. Developing custom scripts and bots to eliminate repetitive tasks, optimize workflows, and boost operational efficiency."
    },
    {
      title: "UI/UX Design",
      description: "Designing intuitive and accessible user interfaces. Focusing on user-centered design principles to create engaging digital products that delight users."
    },
    {
      title: "SEO Optimization",
      description: "Optimizing websites for search engines to increase visibility and drive organic traffic. Implementing best practices for on-page and technical SEO."
    },
    {
      title: "Cloud Architecture",
      description: "Designing scalable and secure cloud infrastructure. Leveraging AWS/Azure services to ensure high availability and disaster recovery for enterprise applications."
    }
  ];
  res.json(services);
});

app.get('/api/experience', (req, res) => {
    const experience = [
        {
            role: "Senior Full Stack Developer",
            company: "TechSolutions Inc.",
            period: "2023 - Present",
            description: "Leading the development of enterprise-scale web applications. Architected microservices solutions and mentored junior developers. Improved system performance by 40%."
        },
        {
            role: "Freelance Creative Technologist",
            company: "Self-Employed",
            period: "2021 - 2023",
            description: "Delivered custom digital solutions for diverse clients. Combined technical development with creative content strategy to boost client engagement metrics."
        },
        {
            role: "Web Developer",
            company: "Digital Studio",
            period: "2020 - 2021",
            description: "Collaborated with designers to implement pixel-perfect user interfaces. Specialized in frontend animations and interactive experiences."
        },
        {
            role: "Frontend Developer Intern",
            company: "Creative Agencies",
            period: "2019 - 2020",
            description: "Assisted in the development of client websites. Gained hands-on experience with modern frontend frameworks and responsive design techniques."
        },
        {
            role: "Open Source Contributor",
            company: "GitHub Community",
            period: "2018 - Present",
            description: "Actively contributing to various open-source projects. Focusing on tooling, documentation, and community support for developer tools."
        }
    ];
    res.json(experience);
});

app.get('/api/stats', (req, res) => {
    const stats = [
        { value: 17, label: "Web Development", suffix: "+" },
        { value: 3, label: "App Development", suffix: "+" },
        { value: 100, label: "Client Satisfaction", suffix: "%" },
        { value: 24, label: "Support Available", suffix: "/7" },
    ];
    res.json(stats);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
