import React from "react";
import microsoft_logo from "../assets/microsoft_logo.svg";
import adobe_logo from "../assets/adobe_logo.svg";
import paypal_logo from "../assets/paypal_logo.svg";
import walmart_logo from "../assets/walmart_logo.svg";
import accenture_logo from "../assets/accenture_logo.svg";
import { Badge } from "@/components/ui/badge";

const Companies = () => {
  return (
    <div className="pt-16">
      <p className="text-lg font-semibold text-gray-600 text-center">
        Trusted by learners from
      </p>
      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-16 md:mt-10 mt-5">
        <img src={adobe_logo} alt="Adobe" className="w-20 md:w-28" />
        <img src={microsoft_logo} alt="Microsoft" className="w-20 md:w-28" />
        <img src={paypal_logo} alt="PayPal" className="w-20 md:w-28" />
        <img src={walmart_logo} alt="Walmart" className="w-20 md:w-28" />
        <img src={accenture_logo} alt="Accenture" className="w-20 md:w-28" />
      </div>

      <p className="text-2xl font-semibold text-gray-600 text-center mt-17">
        Our Platform Offers
      </p>

      <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 md:mt-10 mt-5 pb-5">
        <Badge
          variant="outline"
          className="bg-gray-300 dark:bg-gray-700 
             px-4 py-2 text-sm font-medium"
        >
          <i className="fa-solid fa-book pr-5"></i>
          20K+ Online Cources
        </Badge>

        <Badge
          variant="outline"
          className="bg-gray-300 dark:bg-gray-700 
             px-4 py-2 text-sm font-medium"
        >
          <i className="fa-solid fa-lock-open pr-5"></i>
          Life Time Access
        </Badge>
        <Badge
          variant="outline"
          className="bg-gray-300 dark:bg-gray-700 
             px-4 py-2 text-sm font-medium"
        >
          <i className="fa-solid fa-sack-dollar pr-5"></i>
          Value for Money
        </Badge>
        <Badge
          variant="outline"
          className="bg-gray-300 dark:bg-gray-700 
             px-4 py-2 text-sm font-medium"
        >
          <i className="fa-solid fa-users pr-5"></i>
          Mentors Support
        </Badge>
        <Badge
          variant="outline"
          className="bg-gray-300 dark:bg-gray-700 
             px-4 py-2 text-sm font-medium"
        >
          <i className="fa-solid fa-envelope-open-text pr-5"></i>
          Community Support
        </Badge>
      </div>
    </div>
  );
};

export default Companies;
