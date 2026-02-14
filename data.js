// ==================== COMMISSION DATA ====================
const commissions = [
    { 
        id: 'embedded', 
        name: 'Système embarqué', 
        description: 'Design and development of embedded systems and IoT solutions for smart applications.',
        icon: '🔌',
        color: { bg: 'linear-gradient(135deg, #3b82f6, #06b6d4)', light: '#dbeafe' }
    },
    { 
        id: 'webdev', 
        name: 'Web Dev', 
        description: 'Full-stack web applications and services using modern frameworks and best practices.',
        icon: '🌐',
        color: { bg: 'linear-gradient(135deg, #10b981, #059669)', light: '#d1fae5' }
    },
    { 
        id: 'ai', 
        name: 'AI', 
        description: 'Artificial intelligence and machine learning projects that push boundaries.',
        icon: '🤖',
        color: { bg: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', light: '#ede9fe' }
    },
    { 
        id: 'network', 
        name: 'Réseau', 
        description: 'Network architecture and security solutions for enterprise environments.',
        icon: '📡',
        color: { bg: 'linear-gradient(135deg, #f59e0b, #d97706)', light: '#fef3c7' }
    },
    { 
        id: 'communication', 
        name: 'Communication', 
        description: 'Communication protocols and signal processing for modern systems.',
        icon: '📻',
        color: { bg: 'linear-gradient(135deg, #ec4899, #db2777)', light: '#fce7f3' }
    }
];

// ==================== DEFAULT PROJECTS DATA ====================
const defaultProjects = {
    'embedded': [
        {
            id: 'proj1',
            title: 'Smart Home Controller',
            description: 'IoT-based home automation system with voice control that integrates with major smart home ecosystems. Features include remote monitoring, scheduling, and security alerts.',
            status: 'In Progress',
            technologies: ['Raspberry Pi', 'MQTT', 'Python', 'AWS IoT', 'Node-RED'],
            team: ['Alice Johnson', 'Bob Chen', 'Carol Williams'],
            demo: 'https://example.com/smart-home',
            screenshots: ['https://images.unsplash.com/photo-1558002038-1091a166111c?w=600&h=400&fit=crop']
        },
        {
            id: 'proj2',
            title: 'Industrial Sensor Network',
            description: 'Real-time monitoring system for industrial environments that tracks temperature, humidity, and vibrations using wireless sensor networks.',
            status: 'Planned',
            technologies: ['ESP32', 'LoRa', 'Node.js', 'MongoDB', 'Grafana'],
            team: ['David Kim', 'Eve Rodriguez', 'Frank Miller']
        }
    ],
    'webdev': [
        {
            id: 'proj3',
            title: 'Club Management Portal',
            description: 'Comprehensive web platform for managing club activities, memberships, events, and resources. Features admin dashboard and member profiles.',
            status: 'Completed',
            technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Express'],
            team: ['Grace Davis', 'Henry Wilson', 'Ivy Parker'],
            demo: 'https://example.com/club-portal',
            screenshots: ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop']
        },
        {
            id: 'proj4',
            title: 'Hackathon Registration Platform',
            description: 'End-to-end registration system for hackathons with team formation and real-time updates.',
            status: 'In Progress',
            technologies: ['Vue.js', 'Firebase', 'Python', 'Docker'],
            team: ['Jack Brown', 'Kate Smith', 'Liam Jones']
        }
    ],
    'ai': [
        {
            id: 'proj5',
            title: 'Predictive Maintenance Model',
            description: 'Machine learning model that predicts equipment failures using sensor data.',
            status: 'In Progress',
            technologies: ['TensorFlow', 'Python', 'Scikit-learn', 'Pandas', 'Keras'],
            team: ['Mia Taylor', 'Noah Anderson', 'Olivia Martin']
        },
        {
            id: 'proj6',
            title: 'Sentiment Analysis Tool',
            description: 'NLP-powered tool for analyzing sentiment in social media posts.',
            status: 'Completed',
            technologies: ['BERT', 'PyTorch', 'FastAPI', 'React'],
            team: ['Peter Garcia', 'Quinn Lee', 'Rachel White'],
            demo: 'https://example.com/sentiment',
            screenshots: ['https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop']
        }
    ],
    'network': [
        {
            id: 'proj7',
            title: 'Secure VPN Solution',
            description: 'Enterprise-grade VPN with multi-factor authentication and encrypted tunneling.',
            status: 'Planned',
            technologies: ['OpenVPN', 'WireGuard', 'Linux', 'Docker', 'Nginx'],
            team: ['Sarah Davis', 'Tom Wilson', 'Uma Patel']
        },
        {
            id: 'proj8',
            title: 'Network Monitoring Dashboard',
            description: 'Real-time network monitoring and alerting system with dashboards.',
            status: 'In Progress',
            technologies: ['Prometheus', 'Grafana', 'Python', 'Docker', 'Elasticsearch'],
            team: ['Victor Chen', 'Wendy Brown', 'Xavier Lee']
        }
    ],
    'communication': [
        {
            id: 'proj9',
            title: 'Digital Signal Processor',
            description: 'Real-time DSP system for wireless communication with advanced filtering.',
            status: 'Completed',
            technologies: ['MATLAB', 'C++', 'FPGA', 'RTOS', 'Verilog'],
            team: ['Yuki Tanaka', 'Zoe Anderson', 'Alex Kim'],
            screenshots: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop']
        },
        {
            id: 'proj10',
            title: 'LoRa Communication System',
            description: 'Long-range communication system for IoT devices with low power consumption.',
            status: 'Planned',
            technologies: ['LoRaWAN', 'Arduino', 'Python', 'MQTT'],
            team: ['Ben Wilson', 'Cindy Garcia', 'Dan Martinez']
        }
    ]
};

// ==================== STORAGE KEY ====================
const STORAGE_KEY = 'csi_projects';

// ==================== LOAD PROJECTS FROM STORAGE ====================
let projects = {};

// Load projects from localStorage or use defaults
function loadProjects() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        projects = JSON.parse(saved);
    } else {
        projects = JSON.parse(JSON.stringify(defaultProjects));
        saveProjects();
    }
}

// Save projects to localStorage
function saveProjects() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

// Export projects to JSON file
function exportProjectsToJSON() {
    const data = {
        version: '1.0',
        exportDate: new Date().toISOString(),
        projects: projects
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `csi-projects-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Projects exported successfully!', 'success');
}

// Import projects from JSON file
function importProjectsFromJSON(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            if (data.projects) {
                projects = data.projects;
                saveProjects();
                showNotification('Projects imported successfully!', 'success');
                
                // Refresh current page
                const currentPage = document.querySelector('.nav-link.active')?.getAttribute('data-page');
                if (currentPage) {
                    navigateTo(currentPage);
                }
            } else {
                showNotification('Invalid file format. No projects found.', 'error');
            }
        } catch (error) {
            showNotification('Error reading file. Please check the format.', 'error');
        }
    };
    reader.readAsText(file);
}

// Reset projects to default
function resetProjects() {
    if (confirm('Are you sure you want to reset all projects to default? This will erase all custom projects.')) {
        localStorage.removeItem(STORAGE_KEY);
        projects = JSON.parse(JSON.stringify(defaultProjects));
        saveProjects();
        showNotification('Projects reset to default!', 'success');
        
        // Refresh current page
        const currentPage = document.querySelector('.nav-link.active')?.getAttribute('data-page');
        if (currentPage) {
            navigateTo(currentPage);
        }
    }
}

// Initialize projects on load
loadProjects();

// Export functions to window
window.commissionsData = {
    commissions,
    defaultProjects,
    STORAGE_KEY,
    projects,
    saveProjects,
    exportProjectsToJSON,
    importProjectsFromJSON,
    resetProjects
};
function addProject(commissionId, projectData) {
    const newProject = {
        id: 'proj_' + Date.now(),
        ...projectData,
        technologies: projectData.technologies.split(',').map(t => t.trim()).filter(t => t !== ""),
        team: projectData.team.split(',').map(t => t.trim()).filter(t => t !== ""),
        screenshots: []
    };
    
    if (!projects[commissionId]) projects[commissionId] = [];
    projects[commissionId].push(newProject);
    saveProjects();
    return newProject;
}

// Update existing project
function updateProject(commissionId, projectId, updatedData) {
    const commissionProjects = projects[commissionId];
    const index = commissionProjects.findIndex(p => p.id === projectId);
    
    if (index !== -1) {
        projects[commissionId][index] = {
            ...projects[commissionId][index],
            ...updatedData,
            technologies: typeof updatedData.technologies === 'string' ? 
                updatedData.technologies.split(',').map(t => t.trim()).filter(t => t !== "") : updatedData.technologies,
            team: typeof updatedData.team === 'string' ? 
                updatedData.team.split(',').map(t => t.trim()).filter(t => t !== "") : updatedData.team
        };
        saveProjects();
    }
}

// Delete project
function deleteProject(commissionId, projectId) {
    if (confirm('Are you sure you want to delete this project?')) {
        projects[commissionId] = projects[commissionId].filter(p => p.id !== projectId);
        saveProjects();
        return true;
    }
    return false;
}

// Update the export at the end of data.js
window.commissionsData = {
    ...window.commissionsData,
    addProject,
    updateProject,
    deleteProject,
    projects // Ensure projects is exported
};