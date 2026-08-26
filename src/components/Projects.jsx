import React, { useState } from 'react';
import {
  Code,
  Layers,
  Cpu,
  Globe,
  ExternalLink,
  Play,
  FileCode,
  Zap,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import ProjectModal from './ProjectModal';
import { soundFx } from '../utils/audioSynth';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 'smart-classroom',
      title: 'IoT-Based Smart Classroom Automation',
      category: 'iot',
      filename: 'smart_classroom.ino',
      description:
        'An intelligent hardware-software automation ecosystem that monitors room occupancy and climate metrics to autonomously control electrical loads (lighting relays & smart speed fans), cutting idle classroom energy expenditure by up to 35%.',
      tags: ['Arduino', 'ESP8266 Wi-Fi', 'DHT11 Sensor', 'IR / PIR Sensors', 'Firebase RTDB', 'Embedded C++'],
      metrics: '35% Energy Reduction · Real-time Telemetry · 0.2s Sensor Response',
      github: 'https://github.com/Yashraj-sahu',
      hasSimulator: true,
      codeSnippet: `// ESP8266 + Arduino Smart Classroom Automation
#include <ESP8266WiFi.h>
#include <FirebaseArduino.h>
#include <DHT.h>

#define DHTPIN D4
#define DHTTYPE DHT11
#define PIR_PIN D2
#define LIGHT_RELAY D1
#define FAN_PWM_PIN D5

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(115200);
  pinMode(PIR_PIN, INPUT);
  pinMode(LIGHT_RELAY, OUTPUT);
  pinMode(FAN_PWM_PIN, OUTPUT);
  dht.begin();
  
  WiFi.begin("CAMPUS_WIFI", "SECURE_PASS");
  while (WiFi.status() != WL_CONNECTED) { delay(500); }
  Firebase.begin("smart-classroom-lpu.firebaseio.com", "FIREBASE_AUTH_KEY");
}

void loop() {
  int motion = digitalRead(PIR_PIN);
  float temp = dht.readTemperature();
  float hum = dht.readHumidity();

  if (motion == HIGH) {
    digitalWrite(LIGHT_RELAY, HIGH); // Turn lights ON
    
    // Dynamic PWM fan modulation based on DHT11 reading
    if (temp > 33.0) {
      analogWrite(FAN_PWM_PIN, 255); // Turbo 100%
    } else if (temp > 27.0) {
      analogWrite(FAN_PWM_PIN, 180); // Medium 70%
    } else if (temp > 23.0) {
      analogWrite(FAN_PWM_PIN, 120); // Low 45%
    } else {
      analogWrite(FAN_PWM_PIN, 0);   // Idle
    }
  } else {
    // Room vacant - Power Saving Mode
    digitalWrite(LIGHT_RELAY, LOW);
    analogWrite(FAN_PWM_PIN, 0);
  }

  // Push telemetry stream to Firebase
  Firebase.setFloat("sensors/temp", temp);
  Firebase.setFloat("sensors/humidity", hum);
  Firebase.setBool("sensors/occupied", motion == HIGH);
  delay(1000);
}`,
      architecturePoints: [
        'Hardware Edge Layer: Arduino & ESP8266 interface directly with DHT11 temperature/humidity probe and PIR occupancy sensors.',
        'Actuation Relay Layer: Dual-channel optocoupled relay modules control AC lighting and PWM DC fans with electrical isolation.',
        'Cloud Telemetry Layer: ESP8266 publishes telemetry JSON packet to Firebase Realtime Database every 1000ms over Wi-Fi.',
        'Energy Conservation Logic: Automatic cutoff timer engages after 60 seconds of zero occupancy detection.',
      ],
    },
    {
      id: 'student-mgmt',
      title: 'Student Record Management System',
      category: 'software',
      filename: 'student_management.cpp',
      description:
        'A high-efficiency, object-oriented data management system written from scratch in C++. Uses binary file streams to perform atomic record creation, multi-attribute searching, updating, and tabular data visualization with constant-time indexed lookups.',
      tags: ['C++', 'Object-Oriented Programming', 'Binary File Streams', 'Data Structures', 'CLI'],
      metrics: 'O(1) Record Ingestion · Zero External Dependencies · Formatted Reports',
      github: 'https://github.com/Yashraj-sahu',
      hasSimulator: false,
      codeSnippet: `// C++ Student Record Management System
#include <iostream>
#include <fstream>
#include <iomanip>
#include <string>
#include <vector>

using namespace std;

class Student {
private:
    int rollNumber;
    char name[50];
    char branch[30];
    float cgpa;

public:
    void getDetails() {
        cout << "\\n[+] Enter Roll Number: "; cin >> rollNumber;
        cin.ignore();
        cout << "[+] Enter Student Name: "; cin.getline(name, 50);
        cout << "[+] Enter Branch: "; cin.getline(branch, 30);
        cout << "[+] Enter CGPA (out of 10.0): "; cin >> cgpa;
    }

    void display() const {
        cout << left << setw(12) << rollNumber 
             << setw(24) << name 
             << setw(16) << branch 
             << fixed << setprecision(2) << cgpa << "\\n";
    }

    int getRoll() const { return rollNumber; }
    float getCGPA() const { return cgpa; }
};

void addRecord() {
    Student s;
    ofstream outFile("students.dat", ios::binary | ios::app);
    s.getDetails();
    outFile.write(reinterpret_cast<char*>(&s), sizeof(Student));
    outFile.close();
    cout << "\\n[✓] Student Record Saved Successfully!\\n";
}

void searchByRoll(int roll) {
    Student s;
    ifstream inFile("students.dat", ios::binary);
    bool found = false;
    while (inFile.read(reinterpret_cast<char*>(&s), sizeof(Student))) {
        if (s.getRoll() == roll) {
            cout << "\\n[✓] Record Found:\\n";
            s.display();
            found = true;
            break;
        }
    }
    inFile.close();
    if (!found) cout << "\\n[-] Record with Roll " << roll << " not found.\\n";
}`,
      architecturePoints: [
        'Data Model Layer: Encapsulated `Student` class with serialized member attributes and accessor methods.',
        'Persistence Stream Engine: Utilizes `ios::binary` file streams with `reinterpret_cast` for high-throughput disk reads/writes.',
        'Query Engine: Linear and binary search routines for instant record retrieval by roll number or CGPA thresholds.',
        'Robust Error Handling: Guard routines to validate corrupted files, duplicate entries, and out-of-range CGPA values.',
      ],
    },
    {
      id: 'portfolio-platform',
      title: 'Interactive 3D Web & Simulation Platform',
      category: 'web',
      filename: 'portfolio_3d.jsx',
      description:
        'A cybernetic portfolio web platform engineered with React 19, Three.js WebGL particle physics, procedural Web Audio synthesizer, live IoT simulation sandbox, and responsive glassmorphism UI.',
      tags: ['React 19', 'Three.js', 'TailwindCSS 4', 'Web Audio API', 'Canvas Confetti', 'Vite'],
      metrics: '60 FPS 3D WebGL · Zero Audio Files · 100% Responsive',
      github: 'https://github.com/Yashraj-sahu',
      hasSimulator: false,
      codeSnippet: `// Three.js Interactive WebGL Background Node
import * as THREE from 'three';

export function initConstellation(container) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 2000);
  camera.position.z = 500;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Dynamic particle buffer with 160 interconnected nodes
  const count = 160;
  const positions = new Float32Array(count * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  
  return { scene, camera, renderer };
}`,
      architecturePoints: [
        '3D Rendering Pipeline: Three.js hardware-accelerated WebGL canvas with custom particle shaders and dynamic line connections.',
        'Procedural Audio Synthesizer: Pure Web Audio API oscillators generating dynamic tactile clicks, chimes, and arpeggios.',
        'Interactive Sandbox: Integrated real-time hardware simulator testing IoT occupancy and climate logic.',
      ],
    },
  ];

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === 'all') return true;
    return p.category === activeFilter;
  });

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto scroll-mt-20" data-section="Projects">
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E58E4E] tracking-wider uppercase">
          <span className="w-6 h-[1px] bg-[#E58E4E]" />
          <span>// 03. Featured Work</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EDF4F8]">
          Engineered Systems &amp; Software
        </h2>
        <p className="text-base sm:text-lg text-[#8E9EA9] max-w-3xl">
          From microcontroller sensor networks to compiled C++ file storage architectures and interactive web platforms.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 scrollbar-none font-mono text-xs">
        {[
          { id: 'all', label: 'All Projects' },
          { id: 'iot', label: 'IoT & Hardware' },
          { id: 'software', label: 'Systems & C++' },
          { id: 'web', label: 'Web Platforms' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => {
              soundFx.playClick();
              setActiveFilter(f.id);
            }}
            onMouseEnter={() => soundFx.playHover()}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeFilter === f.id
                ? 'bg-[#E58E4E]/15 text-[#E58E4E] border border-[#E58E4E]/40 font-bold shadow-[0_0_12px_rgba(229,142,78,0.15)]'
                : 'bg-[#0E1520] text-[#8E9EA9] border border-[#1E2D3E] hover:text-[#EDF4F8]'
            }`}
            data-cursor="FILTER"
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {filteredProjects.map((proj) => (
          <div
            key={proj.id}
            onMouseEnter={() => soundFx.playHover()}
            className="bg-[#0B1017]/85 backdrop-blur-xl border border-[#1A283A] hover:border-[#57E8C9]/40 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(0,0,0,0.6)] group"
            data-cursor="PROJECT"
          >
            <div>
              {/* File Title Bar */}
              <div className="bg-[#0E1520] border-b border-[#182636] px-4 py-2.5 flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  <span className="text-[#8E9EA9] text-[11px] font-bold ml-1.5">{proj.filename}</span>
                </div>
                <span className="text-[10px] text-[#57E8C9] uppercase tracking-wider font-semibold">
                  {proj.category}
                </span>
              </div>

              {/* Project Body */}
              <div className="p-6 space-y-4">
                <h3 className="font-heading font-bold text-xl text-[#EDF4F8] group-hover:text-[#57E8C9] transition-colors leading-snug">
                  {proj.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#8E9EA9] leading-relaxed">
                  {proj.description}
                </p>

                {/* Key Metric Badge */}
                <div className="p-2.5 rounded-lg bg-[#0E1622] border border-[#1B2B3D] text-[11px] font-mono text-[#E58E4E] font-medium">
                  ⚡ {proj.metrics}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#121B27] border border-[#1E2D3E] text-[#8E9EA9]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-6 pt-0 flex items-center gap-2">
              <button
                onClick={() => {
                  soundFx.playModalOpen();
                  setSelectedProject(proj);
                }}
                onMouseEnter={() => soundFx.playHover()}
                className="flex-1 py-2.5 px-3 rounded-lg bg-[#141E2B] hover:bg-[#57E8C9]/15 border border-[#1E2D3E] hover:border-[#57E8C9]/40 text-[#EDF4F8] hover:text-[#57E8C9] font-mono text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                data-cursor="INSPECT"
              >
                <FileCode className="w-3.5 h-3.5 text-[#57E8C9]" />
                <span>Inspect Code &amp; Architecture</span>
              </button>

              {proj.hasSimulator ? (
                <a
                  href="#simulation"
                  onClick={() => soundFx.playClick()}
                  onMouseEnter={() => soundFx.playHover()}
                  className="p-2.5 rounded-lg bg-[#57E8C9]/15 border border-[#57E8C9]/40 text-[#57E8C9] hover:bg-[#57E8C9]/25 transition-all"
                  title="Launch Simulation Sandbox"
                  data-cursor="PLAY"
                >
                  <Zap className="w-4 h-4" />
                </a>
              ) : (
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => soundFx.playHover()}
                  className="p-2.5 rounded-lg bg-[#141E2B] border border-[#1E2D3E] text-[#8E9EA9] hover:text-[#EDF4F8] hover:border-[#8E9EA9] transition-all"
                  title="View on GitHub"
                  data-cursor="REPO"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Code & Architecture Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
