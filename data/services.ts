export type ServiceSection = {
  title: string;
  paragraphs: string[];
};

export type Service = {
  slug: string;
  title: string;
  imageSrc: string;
  startingPrice?: string;
  startingPriceLabel?: string;
  description: string;
  metaDescription: string;
  intro: string;
  highlights: string[];
  sections: ServiceSection[];
  relatedSlugs: string[];
};

export const services: Service[] = [
  {
    slug: "eicr-landlord-inspection",
    title: "EICR Landlord Inspection",
    imageSrc: "/Images/electrical_box_wiring.webp",
    startingPrice: "£99",
    startingPriceLabel: "EICR inspections",
    description:
      "Landlord EICR inspections carried out clearly and professionally to help keep rental properties safe and compliant.",
    metaDescription:
      "EICR landlord inspection in Luton for rental properties, homeowners, and periodic electrical safety checks with clear reporting and practical recommendations.",
    intro:
      "If you need an EICR in Luton, the goal is not just to get paperwork issued. You need a clear picture of the condition of the installation, practical guidance on anything that needs attention, and a report that is straightforward to understand.",
    highlights: [
      "Rental property EICRs and periodic inspection reports",
      "Clear observations and practical next-step advice",
      "Checks for ageing wiring, accessories, and protective devices",
      "Useful for landlords, homeowners, and property managers",
    ],
    sections: [
      {
        title: "EICR landlord inspections in Luton",
        paragraphs: [
          "For landlords in Luton, an EICR is one of the key checks that helps show the electrical installation has been inspected properly. It is useful for rental renewals, changeovers between tenants, and any property where you need a clearer view of safety and condition before new work starts.",
          "A well-handled inspection should not leave you with vague wording or confusing recommendations. The point is to identify defects, code observations correctly, and explain what needs to be dealt with now versus what can be planned in as part of wider maintenance.",
        ],
      },
      {
        title: "What an electrical inspection helps you check",
        paragraphs: [
          "An EICR in Luton can help identify outdated consumer units, damaged accessories, missing bonding, signs of overload, wear in wiring systems, and other issues that are easy to miss during day-to-day use. That matters both for safety and for future budgeting if you manage several properties.",
          "It is also a useful starting point before refurbishments, rewires, or major installation work. If the existing electrical system is not in good order, it is better to know that early so the next stage of work is planned properly rather than pieced together after the fact.",
        ],
      },
    ],
    relatedSlugs: [
      "consumer-unit-changes",
      "fault-finding-and-repairs",
      "electrical-installation",
    ],
  },
  {
    slug: "consumer-unit-changes",
    title: "Consumer Unit Changes",
    imageSrc: "/Images/electrical_box_wiring_2.webp",
    startingPrice: "£300",
    startingPriceLabel: "Fuseboard changes",
    description:
      "Consumer unit replacements and upgrades completed to improve protection, reliability, and overall safety.",
    metaDescription:
      "Consumer unit changes in Luton including fuse board upgrades, safer circuit protection, and practical advice on replacing outdated boards.",
    intro:
      "A consumer unit upgrade is often one of the most important electrical improvements in a property. If the board is old, overloaded, or no longer suited to the installation, the whole system can become harder to maintain and less dependable.",
    highlights: [
      "Fuse board replacements and consumer unit upgrades",
      "Improved circuit protection and clearer labelling",
      "Useful when renovating or correcting older installations",
      "Practical advice on whether a full upgrade is justified",
    ],
    sections: [
      {
        title: "Consumer unit upgrades for Luton properties",
        paragraphs: [
          "Many older homes in Luton still have ageing fuse boards or consumer units that do not offer the level of protection expected in a more modern installation. Replacing the board can improve reliability, make faults easier to trace, and bring the setup more in line with current standards.",
          "A good consumer unit change is not just a box swap. It needs the existing circuits to be checked properly, the layout to be thought through carefully, and the final result to be neat, clearly labelled, and sensible for the property it serves.",
        ],
      },
      {
        title: "When a fuse board change is worth considering",
        paragraphs: [
          "If circuits trip regularly, if there is no modern RCD or RCBO protection, or if the installation has grown over time without proper organisation, it may be time to review the consumer unit. This is especially common in homes that have had extensions, kitchen upgrades, or several generations of electrical additions.",
          "For landlords and homeowners in Luton, a consumer unit upgrade can also make later work more straightforward. New circuits, cooker supplies, outdoor power, and inspection work all become easier to manage when the board is set up clearly and safely from the start.",
        ],
      },
    ],
    relatedSlugs: [
      "eicr-landlord-inspection",
      "fault-finding-and-repairs",
      "rewires",
      "ev-charger-installation",
    ],
  },
  {
    slug: "rewires",
    title: "Rewires",
    imageSrc: "/Images/electrician_at_work_wiring.webp",
    startingPrice: "£2,789",
    startingPriceLabel: "House rewires",
    description:
      "Partial and full rewires for older properties, renovations, and installations that no longer meet modern standards.",
    metaDescription:
      "House rewires in Luton including partial and full rewiring for older properties, renovations, and electrical systems that need a safer long-term upgrade.",
    intro:
      "Rewiring work is usually about more than replacing old cable. It is about making sure the installation is suitable for how the property is actually used today, with the right circuit layout, safer protection, and enough capacity for modern living.",
    highlights: [
      "Partial and full house rewires",
      "Useful for older homes and renovation projects",
      "Better circuit layout for modern appliances and extensions",
      "Planned with disruption, access, and finish quality in mind",
    ],
    sections: [
      {
        title: "House rewires in Luton for older electrical systems",
        paragraphs: [
          "Older properties in Luton often have wiring that has been altered several times across different decades. That can leave you with inconsistent accessories, mixed cable ages, limited circuit capacity, and installations that are difficult to maintain confidently.",
          "A rewire allows the property to be reset properly. Whether it is a full rewire or a partial rewire, the aim is to create a cleaner and safer system with the right number of circuits, sensible socket and lighting positions, and a setup that supports current household demands.",
        ],
      },
      {
        title: "When a partial or full rewire makes sense",
        paragraphs: [
          "Rewires are often worth considering when a property is being renovated, when repeated defects keep showing up during inspections, or when the existing installation no longer reflects the way the home is used. Tripping, outdated accessories, poor previous alterations, and limited socket coverage are all common signs.",
          "For homeowners and landlords in Luton, rewiring work is easier to manage when it is planned before decorating, kitchen refits, or extension work begins. That avoids doing the same areas twice and helps keep the electrical side of the project aligned with the rest of the build.",
        ],
      },
    ],
    relatedSlugs: [
      "consumer-unit-changes",
      "electrical-installation",
      "fault-finding-and-repairs",
    ],
  },
  {
    slug: "ev-charger-installation",
    title: "EV Charger Installation",
    imageSrc: "/Images/EV_charger_installation.webp",
    description:
      "Home EV charger installations planned around your vehicle, property, and existing electrical supply.",
    metaDescription:
      "Home EV charger installation in Luton and nearby areas. Arrange an assessment and a clear quote for your property.",
    intro:
      "Choosing where to install a home charger depends on your parking, the route for the cable, and the condition and capacity of the existing electrical installation. We can assess the property and explain the options before work is agreed.",
    highlights: [
      "Home EV charger installation enquiries",
      "Charger position and cable route planned around your property",
      "Existing electrical supply considered before installation",
      "Clear quote provided before any planned work begins",
    ],
    sections: [
      {
        title: "Home EV charger installations in Luton",
        paragraphs: [
          "A home charger makes it easier to charge an electric vehicle where you park. The right setup depends on the property layout, the vehicle and charger, and how the existing electrical supply can support the installation.",
          "We discuss the proposed location and cable route with you, then review the electrical installation before confirming the work. If any additional electrical improvements are needed, these can be explained and quoted before you decide how to proceed.",
        ],
      },
      {
        title: "Planning a charger installation",
        paragraphs: [
          "Before installation, it helps to know where the vehicle is normally parked, how far that is from the electrical supply, and whether there are access or cable-routing constraints. Sharing these details when you request a quote can help us understand the job.",
          "Contact PowerPro Contractors with your postcode and a brief description of the property. We will confirm availability in your area and discuss the next steps for an assessment and quote.",
        ],
      },
    ],
    relatedSlugs: [
      "consumer-unit-changes",
      "electrical-installation",
      "garden-and-external-power",
    ],
  },
  {
    slug: "pat-testing",
    title: "PAT Testing",
    imageSrc: "/Images/oven_open.webp",
    description:
      "Portable appliance testing for workplaces, landlords, and commercial settings with organised reporting.",
    metaDescription:
      "PAT testing in Luton for landlords, workplaces, and commercial settings with organised appliance checks and clear reporting.",
    intro:
      "PAT testing is useful when you need a practical way to check portable appliances are being managed sensibly. It is especially relevant for landlords, offices, shared spaces, and businesses that want a clearer record of what has been tested and what may need replacing.",
    highlights: [
      "Portable appliance checks for workplaces and rented properties",
      "Clear reporting for tested items and failed equipment",
      "Useful for routine safety management and record keeping",
      "Suitable for landlords, offices, and small commercial sites",
    ],
    sections: [
      {
        title: "PAT testing services in Luton",
        paragraphs: [
          "PAT testing in Luton helps landlords and businesses keep better oversight of portable electrical items such as kettles, extension leads, desktop equipment, cleaning appliances, and other regularly used devices. It is a practical maintenance step rather than a box-ticking exercise when done properly.",
          "The value comes from having appliances tested in an organised way, identifying damaged or unsuitable items early, and leaving a usable record behind. That is particularly helpful where equipment changes hands regularly or where multiple items are spread across one property or site.",
        ],
      },
      {
        title: "Why portable appliance testing is useful",
        paragraphs: [
          "Portable appliance testing can help reduce avoidable risk caused by damaged plugs, worn leads, casing faults, or misuse that has not been picked up by routine visual checks. In some settings, small issues are easy to ignore until the equipment fails or becomes unsafe.",
          "For landlords and commercial clients in Luton, PAT testing can also support a more structured maintenance process. When you know what has been checked and what condition it is in, it becomes easier to repair, replace, or remove items before they become a bigger problem.",
        ],
      },
    ],
    relatedSlugs: [
      "eicr-landlord-inspection",
      "fault-finding-and-repairs",
      "emergency-lighting-and-smoke-alarm-hmo-compliance",
    ],
  },
  {
    slug: "fault-finding-and-repairs",
    title: "Fault Finding and Repairs",
    imageSrc: "/Images/electrical_box_wiring_3.webp",
    description:
      "Fault finding and electrical repairs for tripping circuits, loss of power, damaged fittings, and recurring issues.",
    metaDescription:
      "Electrical fault finding and repairs in Luton for tripping circuits, power loss, damaged fittings, and recurring electrical problems in homes and rental properties.",
    intro:
      "When electrics start tripping, a circuit stops working, or power cuts out in one part of the property, the priority is to identify the real cause rather than guessing. Good fault finding saves time, avoids unnecessary replacements, and gets the system working reliably again.",
    highlights: [
      "Fault finding for tripping circuits and power loss",
      "Repairs to damaged fittings, accessories, and wiring faults",
      "Useful for urgent issues and recurring electrical problems",
      "Clear explanation of what failed and what needs doing next",
    ],
    sections: [
      {
        title: "Electrical fault finding in Luton",
        paragraphs: [
          "Fault finding work in Luton often starts with issues such as a breaker tripping repeatedly, lights going out, sockets losing power, or one part of the property behaving inconsistently. Those symptoms can come from several different causes, which is why proper diagnosis matters.",
          "Instead of replacing parts at random, the job should focus on tracing the fault methodically and testing the relevant part of the circuit. That makes it easier to identify whether the issue sits with the accessory, the wiring, the protective device, or equipment connected to the circuit.",
        ],
      },
      {
        title: "Repairs that solve recurring electrical problems",
        paragraphs: [
          "Electrical repairs in Luton are most useful when the root problem is explained clearly. Homeowners and landlords need to know not only what has failed, but whether the failure points to a wider installation issue that should be reviewed before it causes another callout.",
          "Fault finding is also often the first step before larger remedial work. If the repair exposes poor previous alterations, overloaded circuits, or ageing components, it can make sense to plan follow-on work properly rather than leave the property in a cycle of repeated short-term fixes.",
        ],
      },
    ],
    relatedSlugs: [
      "consumer-unit-changes",
      "rewires",
      "eicr-landlord-inspection",
    ],
  },
  {
    slug: "electrical-installation",
    title: "Electrical Installation",
    imageSrc: "/Images/kitchen_countertop_electrical_sockets.webp",
    description:
      "General electrical installation work completed safely and neatly for homes, rental properties, and businesses.",
    metaDescription:
      "Electrical installation in Luton for homes, landlords, and small commercial jobs including new circuits, accessories, lighting, and upgrade work.",
    intro:
      "Electrical installation work covers a wide range of jobs, but the same standards still matter on each one: safe design, tidy workmanship, sensible placement, and a finished result that fits the way the property is used day to day.",
    highlights: [
      "General installation work for homes and rental properties",
      "New circuits, fittings, accessories, and electrical upgrades",
      "Planned around practical use and clean finishing",
      "Suitable for renovations, maintenance, and improvement work",
    ],
    sections: [
      {
        title: "Electrical installation work in Luton",
        paragraphs: [
          "Electrical installation jobs in Luton can include anything from adding new points and lighting to planning power for a refurbished room or upgrading existing accessories that are worn out or no longer suitable. Even smaller jobs benefit from a clean and methodical approach.",
          "A good installation should feel considered once the work is complete. That means sockets and switches placed where they are genuinely useful, cabling routes thought through properly, and the final finish left tidy rather than rushed just to close the job out quickly.",
        ],
      },
      {
        title: "Why careful installation standards matter",
        paragraphs: [
          "Poor electrical installation work usually creates problems later rather than immediately. That can show up as awkward layouts, overloaded circuits, poorly supported accessories, or the need to revisit recent work sooner than expected. Getting the planning right at the start prevents that.",
          "For homes and rental properties in Luton, installation work is often most effective when it is tied into a wider plan for the property. Whether the job is part of maintenance, a refresh, or a larger renovation, the electrical side should support the finished space properly rather than become an afterthought.",
        ],
      },
    ],
    relatedSlugs: [
      "rewires",
      "garden-and-external-power",
      "consumer-unit-changes",
      "ev-charger-installation",
    ],
  },
  {
    slug: "garden-and-external-power",
    title: "Garden and External Power",
    imageSrc: "/Images/outdoor_garden_lights.webp",
    description:
      "Outdoor sockets, garden power, and external electrical supplies installed for convenience, lighting, and equipment use.",
    metaDescription:
      "Garden and external power in Luton including outdoor sockets, garden lighting supplies, and safe power for sheds, offices, and exterior equipment.",
    intro:
      "Outdoor power needs to be planned with exposure, cable routing, switching, and long-term reliability in mind. Whether the goal is convenience or a more developed garden setup, the installation should be suitable for external use from the start.",
    highlights: [
      "Outdoor sockets and weather-suitable power points",
      "Power supplies for sheds, garden rooms, and exterior equipment",
      "Useful for lighting, tools, maintenance, and seasonal use",
      "Installed with practical routing and external conditions in mind",
    ],
    sections: [
      {
        title: "Garden and outdoor electrical work in Luton",
        paragraphs: [
          "Garden and external power installations in Luton are useful for much more than occasional lawn equipment. Homeowners often want power for lighting, water features, outdoor cooking areas, garden offices, workshops, or general convenience around the property.",
          "Because the work sits outside, the design needs to account for weather exposure, protection, and sensible cable runs. Outdoor electrical points should feel deliberate and dependable rather than added as a quick extension of an indoor circuit without proper thought.",
        ],
      },
      {
        title: "When external power is worth adding",
        paragraphs: [
          "External power can make a property easier to use and maintain year-round. It reduces the need for temporary leads, gives clearer control over outdoor equipment, and can help support future additions such as garden rooms, CCTV equipment, or upgraded lighting schemes.",
          "For properties in Luton where outside space is being improved, this kind of work is best planned alongside any landscaping or building changes. That keeps routes cleaner, avoids repeated disruption, and helps make sure the electrical side suits the finished outdoor layout.",
        ],
      },
    ],
    relatedSlugs: [
      "electrical-installation",
      "cctv",
      "consumer-unit-changes",
    ],
  },
  {
    slug: "cctv",
    title: "CCTV",
    imageSrc: "/Images/indoor_camera.webp",
    description:
      "CCTV installation to improve property security with practical positioning, tidy cabling, and dependable setup.",
    metaDescription:
      "CCTV installation in Luton with practical camera positioning, tidy cabling, and reliable setup for homes, rental properties, and small commercial premises.",
    intro:
      "A CCTV system is only useful if it is positioned well, installed neatly, and easy to rely on once it is in place. The best setups are planned around the actual property rather than treated as a one-size-fits-all package.",
    highlights: [
      "CCTV installation for homes and rental properties",
      "Practical camera positioning for entry points and key areas",
      "Neat cabling and dependable setup",
      "Useful for security, monitoring, and peace of mind",
    ],
    sections: [
      {
        title: "CCTV installation for Luton properties",
        paragraphs: [
          "CCTV installation in Luton is often most effective when it focuses on the specific layout of the property. Entrances, side access, driveways, rear boundaries, and outbuildings all create different monitoring needs, so camera positions should be chosen with a clear purpose rather than simply placed wherever it is easiest.",
          "A tidy installation matters as much as the hardware itself. Cabling should be routed cleanly, equipment should be mounted sensibly, and the finished system should feel like part of the property rather than a rushed add-on with exposed or awkward runs.",
        ],
      },
      {
        title: "Why a well-planned CCTV setup matters",
        paragraphs: [
          "A poorly placed CCTV system can leave blind spots, unreliable coverage, or cameras aimed at the wrong areas. Planning the system properly helps the footage be more useful, keeps the appearance of the property cleaner, and makes the setup easier to manage over time.",
          "For homeowners and landlords in Luton, CCTV can also work well alongside outdoor power improvements and smoke alarm or safety upgrade work. When related jobs are planned together, the installation is usually cleaner and the property is better prepared for future additions.",
        ],
      },
    ],
    relatedSlugs: [
      "garden-and-external-power",
      "fault-finding-and-repairs",
      "electrical-installation",
    ],
  },
  {
    slug: "emergency-lighting-and-smoke-alarm-hmo-compliance",
    title: "Emergency Lighting and Smoke Alarm HMO Compliance",
    imageSrc: "/Images/outdoor_lighting.webp",
    description:
      "Emergency lighting and smoke alarm installations designed to support HMO safety requirements and compliance needs.",
    metaDescription:
      "Emergency lighting and smoke alarm installation in Luton for HMOs, landlords, and property managers looking to improve safety and compliance.",
    intro:
      "For HMOs and managed properties, smoke alarm and emergency lighting work needs to be approached carefully. The installation should support safety, make sense for the layout of the property, and leave the landlord with a clearer understanding of what has been installed and why.",
    highlights: [
      "Smoke alarm and emergency lighting work for HMOs",
      "Useful for landlords and managed rental properties",
      "Planned around property layout and practical use",
      "Helps support a safer and better-documented setup",
    ],
    sections: [
      {
        title: "Smoke alarms and emergency lighting for HMOs in Luton",
        paragraphs: [
          "Landlords and property managers in Luton often need smoke alarm and emergency lighting work as part of wider HMO maintenance or improvement plans. These systems need more than a basic fit-out if they are going to suit the layout and daily use of the property properly.",
          "Where multiple occupants use shared escape routes and communal areas, it is important that alarms, lighting positions, and overall coverage are considered carefully. The work should support a safer building and make later checks, maintenance, and property management easier.",
        ],
      },
      {
        title: "Why HMO compliance work should be planned properly",
        paragraphs: [
          "Compliance-related electrical work is easier to manage when the property is reviewed as a whole rather than treated as a series of isolated fixes. That helps identify where upgrades, replacements, or remedial work can be combined for a cleaner long-term result.",
          "For HMOs in Luton, smoke alarm and emergency lighting improvements often sit alongside inspection work, consumer unit upgrades, and general remedial electrical tasks. Planning those items together can reduce disruption, improve clarity, and leave the property in a better overall condition.",
        ],
      },
    ],
    relatedSlugs: [
      "eicr-landlord-inspection",
      "pat-testing",
      "consumer-unit-changes",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
