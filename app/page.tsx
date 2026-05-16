"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Mail, Phone, ExternalLink, Code2, Database, Cloud, Shield, Layers, ChevronRight, MapPin, Calendar, Briefcase, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { projects, skills } from "@/lib/data";
import { GravityStarsBackground } from "@/components/animate-ui/components/backgrounds/gravity-stars";


// GitHub icon as inline SVG (avoids lucide-react version issues)
function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function Portfolio() {
  

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Navbar */}
     
      
      <main className="max-w-5xl mx-auto px-4 py-12 space-y-20">
        {/* Hero */}
        <section id="about" className="relative min-h-screen  px-4 sm:px-8 pt-28 sm:pt-32 pb-20 overflow-hidden">
         <GravityStarsBackground/>
            
            <Badge variant="gold"><Briefcase className="w-4 h-4" /> Full Stack Developer</Badge>
          
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">
            Building Modern Web
            <span className="text-primary"> Experiences</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Frontend-focused Full Stack Developer with hands-on experience building responsive web applications
            using React.js, Next.js, Tailwind CSS, Node.js, and MongoDB. Passionate about clean code, reusable
            components, and seamless user experiences.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <Button asChild>
              <a href="mailto:irfanmd2028@gmail.com">
                <Mail className="w-4 h-4 mr-2" />
                Get in Touch
              </a>
            </Button>
            <Button variant="outline" asChild>
              {/* <a href="https://linkedin.com/in/md-irfan-2492061b9" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </a> */}
            </Button>
            <Button variant="outline" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <GitHubIcon className="w-4 h-4 mr-2" />
                GitHub
              </a>
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground pt-2">
            <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> 7097136750</span>
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> India</span>
          </div>
        </section>

        {/* Experience */}
        <section id="experience">
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-bold">Experience</h2>
          </div>
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-xl">Full Stack Developer Intern</CardTitle>
                  <p className="text-muted-foreground font-medium">ZyrixCraft · Remote, India</p>
                </div>
                <Badge variant="secondary" className="w-fit">
                  <Calendar className="w-3 h-3 mr-1" />
                  July 2025 – Dec 2025
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                "Built and shipped full-stack features using React.js, Node.js, Express.js, and MongoDB in a startup environment",
                "Developed responsive, mobile-first interfaces with Tailwind CSS for real-world users",
                "Implemented authentication, API integrations, and async data handling for smoother user workflows",
                "Improved code maintainability using reusable components, modular logic, and clean architecture practices",
                "Worked closely with founders and senior developers using Agile practices, Git, and code reviews",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <ChevronRight className="w-4 h-4 text-primary mt-1 shrink-0" />
                  <p className="text-muted-foreground">{item}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Projects */}
        <section id="projects">
          <div className="flex items-center gap-3 mb-8">
            <Code2 className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-bold">Projects</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.title} className="group hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">{project.icon}</div>
                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <GitHubIcon className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                  <CardTitle className="text-lg mt-3">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">{tech}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills">
          <div className="flex items-center gap-3 mb-8">
            <Shield className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-bold">Technical Skills</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <Card key={category}>
                <CardHeader>
                  <CardTitle className="text-base">{category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <Badge key={skill} variant="secondary" className="font-normal">{skill}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-bold">Education</h2>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-lg">Bachelor of Technology (B.Tech)</CardTitle>
                    <p className="text-muted-foreground">Electronics and Communication Engineering</p>
                    <p className="text-sm text-muted-foreground">Rajiv Gandhi Prodyogiki Vishwavidyalaya, Bhopal</p>
                  </div>
                  <Badge variant="secondary">May 2021 – Aug 2024</Badge>
                </div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-lg">Diploma in Engineering</CardTitle>
                    <p className="text-sm text-muted-foreground">Maulana Azad National Urdu University (MANUU), Hyderabad</p>
                  </div>
                  <Badge variant="secondary">July 2017 – June 2020</Badge>
                </div>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <Separator />
        <footer className="text-center text-sm text-muted-foreground pb-8">
          <p>Built with Next.js, shadcn/ui & Tailwind CSS</p>
          <p className="mt-1">Md Irfan · 2026</p>
        </footer>
      </main>
    </div>
  );
}