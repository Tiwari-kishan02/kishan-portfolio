"""Database seed script: populates initial data."""
import asyncio
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from app.core.database import AsyncSessionLocal, create_db_and_tables
from app.models import (
    Project, Skill, Certification, DSATopic, AWSLearning, LearningStatus, BlogPost
)
import json


async def seed():
    await create_db_and_tables()
    async with AsyncSessionLocal() as db:
        # ── Projects ──────────────────────────────────────────────────────────
        projects = [
            Project(
                slug="aegis",
                title="Aegis",
                tagline="Full-Stack Women Safety Web Application",
                description="A women-safety emergency web application with email login and one-tap access to Cab, Police and Ambulance.",
                problem_statement="Women need rapid, one-tap access to help without navigating complex menus.",
                tech_stack=json.dumps(["Email Login", "Live Location"]),
                features=json.dumps([
                    "Built a safety web app with email login and one-tap access to Cab, Police and Ambulance services from the home screen.",
                    "Shares the user's live location with the nearest police station when an emergency is triggered.",
                ]),
                challenges="Ensuring reliable location broadcast and intuitive one-handed interface for rapid emergency response.",
                live_url="https://aegis.kishantech.me",
                github_url="https://github.com/Tiwari-kishan02/aegis-her",
                category="security",
                status="completed",
                is_featured=True,
                sort_order=1,
            ),
            Project(
                slug="safetynet",
                title="SafetyNet+",
                tagline="AI-Based Digital Safety Platform",
                description="Flask cybersecurity web app with ML scam/fraud detection and phishing protection.",
                problem_statement="Online scam phone numbers and fake OTP messages are pervasive.",
                tech_stack=json.dumps(["Python", "Flask", "Scikit-learn", "HTML", "CSS", "JavaScript"]),
                features=json.dumps([
                    "Built a Flask web application that checks scam phone numbers and accounts and detects fake OTP messages and phishing emails.",
                    "Trained and integrated Scikit-learn models for spam and fraud text classification behind a simple, user-friendly interface.",
                ]),
                challenges="Training accurate ML models with limited labelled data, balancing precision vs. recall for security-critical classifications.",
                live_url="https://safety.kishantech.me",
                github_url="https://github.com/Tiwari-kishan02/Safety-Net-",
                category="security",
                status="completed",
                is_featured=True,
                sort_order=2,
            ),
            Project(
                slug="chitti",
                title="Chitti",
                tagline="AI security assistant with phishing detection, FastAPI, Docker & CI/CD",
                description="Chitti is an AI-powered security assistant named after the iconic Tamil sci-fi robot. It features a phishing URL detection model served via FastAPI, containerised with Docker, and deployed with a full CI/CD pipeline on AWS.",
                problem_statement="Phishing URLs are increasingly sophisticated. Chitti provides a scalable, production-ready API that security teams and end users can query to check URL safety.",
                tech_stack=json.dumps(["Python", "FastAPI", "scikit-learn", "Docker", "GitHub Actions", "AWS EC2", "AWS S3"]),
                features=json.dumps([
                    "Phishing URL detection ML model",
                    "FastAPI REST endpoint",
                    "Docker containerisation",
                    "GitHub Actions CI/CD pipeline",
                    "AWS deployment",
                    "Automated testing on every push",
                ]),
                challenges="Building a robust CI/CD pipeline from scratch, optimising Docker image size, and tuning the ML model for high precision.",
                live_url="https://chitti.kishantech.me",
                github_url="https://github.com/Tiwari-kishan02/Chitti",
                category="ai",
                status="in-progress",
                is_featured=True,
                sort_order=3,
            ),
            Project(
                slug="safety-navigation-ai",
                title="Wumpus World & Sokoban AI Game",
                tagline="Indian mythology-themed puzzle and search agent game",
                description="A hybrid AI game combining the classic Sokoban puzzle and Wumpus World exploration, reimagined with an Indian mythology theme.",
                problem_statement="Traditional AI coursework games lack cultural relevance. This project reimagines classic AI search and logic problems in an engaging mythological setting.",
                tech_stack=json.dumps(["Python", "Flask", "HTML", "CSS", "JavaScript", "Git & GitHub"]),
                features=json.dumps([
                    "Sokoban puzzle levels",
                    "Wumpus World exploration",
                    "Indian mythology theme and characters",
                    "AI agent with search algorithms",
                ]),
                challenges="Implementing efficient AI search while maintaining real-time game performance.",
                live_url="",
                github_url="https://github.com/Tiwari-kishan02/Safety-Navigation-AI",
                category="games",
                status="completed",
                is_featured=False,
                sort_order=4,
            ),
        ]
        for p in projects:
            db.add(p)

        # ── Skills ────────────────────────────────────────────────────────────
        skills = [
            Skill(name="Python", category="Programming", status="Proficient", icon="python", sort_order=1),
            Skill(name="C", category="Programming", status="Intermediate", icon="c", sort_order=2),
            Skill(name="C++", category="Programming", status="Intermediate", icon="cpp", sort_order=3),
            Skill(name="SQL", category="Database", status="Intermediate", icon="database", sort_order=4),
            Skill(name="Web Development (HTML, CSS, JavaScript)", category="Web", status="Proficient", icon="web", sort_order=5),
            Skill(name="ASP.NET", category="Web", status="Basic", icon="dotnet", sort_order=6),
            Skill(name="Linux", category="Tools & OS", status="Intermediate", icon="linux", sort_order=7),
            Skill(name="Git & GitHub", category="Tools & OS", status="Proficient", icon="git", sort_order=8),
        ]
        for s in skills:
            db.add(s)

        # ── Certifications ────────────────────────────────────────────────────
        db.add(Certification(
            title="AWS Generative AI",
            issuer="Amazon Web Services",
            issued_date="2024",
            credential_url="",
            badge_color="#FF9900",
            sort_order=1,
        ))

        # ── DSA Topics ────────────────────────────────────────────────────────
        dsa_topics = [
            ("Arrays", "in-progress", 0, 50, 1),
            ("Strings", "in-progress", 0, 40, 2),
            ("Linked Lists", "not-started", 0, 30, 3),
            ("Stacks & Queues", "not-started", 0, 25, 4),
            ("Trees", "not-started", 0, 35, 5),
            ("Graphs", "not-started", 0, 40, 6),
            ("Recursion", "not-started", 0, 20, 7),
            ("Sorting & Searching", "not-started", 0, 25, 8),
            ("Dynamic Programming", "not-started", 0, 50, 9),
        ]
        for name, status, solved, target, order in dsa_topics:
            db.add(DSATopic(name=name, status=status, problems_solved=solved, target_problems=target, sort_order=order))

        # ── AWS Services ──────────────────────────────────────────────────────
        aws_services = ["EC2", "S3", "IAM", "VPC", "RDS", "Lambda", "CloudFront", "Route 53", "CloudWatch"]
        for i, svc in enumerate(aws_services, 1):
            db.add(AWSLearning(service_name=svc, status="in-progress", sort_order=i))

        # ── Learning Status ───────────────────────────────────────────────────
        db.add(LearningStatus(
            total_problems_solved=0,
            aws_target_date="December 2026",
            aws_overall_status="In progress",
        ))

        # ── Blog Posts (placeholder) ──────────────────────────────────────────
        db.add(BlogPost(
            slug="getting-started-with-aws",
            title="Getting Started with AWS: My Learning Journey",
            excerpt="Documenting my path from zero to cloud as a BSc IT student targeting AWS certification by December 2026.",
            content="# Getting Started with AWS\n\nI'm Kishan Tiwari, a BSc IT student at Rajiv Gandhi College, Vashi. This post documents my AWS learning journey...\n\n## Why AWS?\n\nCloud computing is the backbone of modern DevOps and DevSecOps pipelines...",
            tags=json.dumps(["AWS", "Cloud", "Learning", "DevOps"]),
            published=True,
        ))
        db.add(BlogPost(
            slug="aegis-building-women-safety-app",
            title="Building Aegis: A Women Safety Web Application",
            excerpt="How I designed and built Aegis — a one-tap emergency alert system for women's safety.",
            content="# Building Aegis\n\nAegis started as a college project but grew into something I'm genuinely proud of...\n\n## The Problem\n\nWomen's safety in India is a critical issue...",
            tags=json.dumps(["Project", "Web Dev", "Safety", "Flask"]),
            published=True,
        ))

        await db.commit()
        print("✅ Database seeded successfully!")


if __name__ == "__main__":
    asyncio.run(seed())
