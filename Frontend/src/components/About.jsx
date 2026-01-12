import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import aboutImg from "../assets/About.png";

const features = [
  "Simplified Learning",
  "Expert Trainers",
  "Big Experience",
  "Lifetime Access",
];

export default function About() {
  return (
    <section className="w-full py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT IMAGE */}
          <Card className="overflow-hidden rounded-2xl shadow-lg">
            <CardContent className="p-0 ">
              <img
                src={aboutImg}
                alt="Learning Experience"
                className="w-full h-full object-cover "
              />
            </CardContent>
          </Card>

          {/* RIGHT CONTENT */}
          <div>
            <p className="text-sm font-semibold tracking-widest text-primary uppercase mb-3">
              About Us
            </p>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
              We Are Maximize Your <br /> Learning Growth
            </h2>

            <p className="text-muted-foreground mb-6 max-w-xl">
              We provide modern Learning Management System to simplify online
              education, track progress, and enhance student-instructor
              collaboration efficiently.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary w-5 h-5" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
