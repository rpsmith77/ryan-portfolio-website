import styles from "../page.module.css";
import Image from "next/image";
import ProfilePic from "@/public/profile-pic.webp";

export default function Profile() {
  return (
    <div className={styles.profile}>
      <h1 className={styles.profileHeader}>
        I&apos;m Ryan, a{" "}
        <span className={styles.colorAccent}>Software Engineer</span> with a
        passion for creating effective and engaging experiences.
      </h1>
      <div className={styles.profilePic}>
        <Image
          src={ProfilePic}
          alt="Picture of Ryan Smith"
          className={styles.profileImage}
          sizes="(max-width: 1005px) 80vw, 460px"
          priority
        />
      </div>
      <div className={styles.profileDesc}>
        <p>
          My days at work are spent deep in inflight entertainment and
          connectivity systems for aircraft, writing C++, Python, and Java to
          resolve hardware-software integration issues across large airline
          fleets. It&apos;s a great place to tackle complex, often undocumented
          challenges. But what really drives me is the creative side of
          building things.
        </p>
        <p>
          Outside of my professional work, I&apos;m always tinkering with personal
          projects. I love the feeling of bringing an idea to life, whether
          it&apos;s a hardware project that integrates software, like my live
          subway map display or a wood replica of Wrigley Field&apos;s
          scoreboard, or a web application that solves a real-world problem.
          It&apos;s the challenge of figuring out how all the pieces fit
          together that keeps me hooked.
        </p>
        <p>
          I find that my professional work and my personal projects complement
          each other. The problem-solving skills I use at work translate
          directly to my personal projects, and the creativity I exercise in
          my personal projects, and hobbies like woodworking and audio
          animatronics, keeps me energized for my work. It&apos;s a continuous
          cycle of learning and building.
        </p>
      </div>
      <h2 className={styles.profileFooter}>Let&apos;s get started.</h2>
    </div>
  );
}