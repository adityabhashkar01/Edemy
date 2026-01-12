import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className=" border-t bg-gray-100">
      <div className="container mx-auto px-4 py-12">
        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* BRAND */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/favicon.svg"
                alt="Edemy Logo"
                className="w-10 h-10 object-contain"
              />
              <h2 className="text-2xl font-bold text-primary">Edemy</h2>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Edemy is a modern Learning Management System designed to help
              students learn efficiently and instructors teach effectively.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer">About Us</li>
              <li className="hover:text-primary cursor-pointer">Courses</li>
              <li className="hover:text-primary cursor-pointer">Instructors</li>
              <li className="hover:text-primary cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer">Help Center</li>
              <li className="hover:text-primary cursor-pointer">
                Terms & Conditions
              </li>
              <li className="hover:text-primary cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-primary cursor-pointer">FAQs</li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="font-semibold mb-4">Stay Connected</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to get updates on new courses and features.
            </p>

            <div className="flex gap-3">
              <i className="fa-brands fa-linkedin cursor-pointer hover:text-primary text-2xl"></i>
              <i className="fa-brands fa-telegram cursor-pointer hover:text-primary text-2xl"></i>
              <i className="fa-brands fa-square-x-twitter cursor-pointer hover:text-primary text-2xl"></i>
              <i className="fa-brands fa-facebook cursor-pointer hover:text-primary text-2xl"></i>
              <i className="fa-brands fa-youtube cursor-pointer hover:text-primary text-2xl"></i>
              <i className="fa-brands fa-square-instagram cursor-pointer hover:text-primary text-2xl"></i>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* BOTTOM SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground gap-4">
          <p>© {new Date().getFullYear()} Edemy. All rights reserved.</p>
          <p>Built with ❤️ for learners</p>
        </div>
      </div>
    </footer>
  );
}
