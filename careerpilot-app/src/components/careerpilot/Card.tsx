import Link from "next/link";
import Image from "next/image";
import { Arrow } from "./Shell";

type CardProps = {
  title: string;
  description: string;
  category: string;
  skills: string[];
  duration: string;
  milestoneCount: number;
  image?: { src: string; alt: string };
  action?: { href: string; label: string };
};

export default function Card({title, description, category, skills, duration, milestoneCount, image, action}: CardProps){
  const content = <>
    {image && <Image src={image.src} alt={image.alt} width={600} height={300} className="mb-4 h-32 w-full rounded-md object-cover" />}
    <div className="cp-card-top flex items-center justify-between"><span className="cp-tag">{category}</span>{action && <Arrow diagonal/>}</div>
    <h3>{title}</h3><p>{description}</p>
    <div className="cp-tags flex flex-wrap gap-1.5">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
    <div className="cp-card-foot"><span>{duration}</span><span>{milestoneCount} milestones</span></div>
  </>;
  return action
    ? <Link href={action.href} aria-label={action.label} className="cp-career-card block h-full min-w-0">{content}</Link>
    : <article className="cp-career-card h-full min-w-0">{content}</article>;
}
