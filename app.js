// Reusable TRUVA logo rendering the official logo image asset
const Logo = ({ className = "" }) => (
  <img 
    src="logo.png" 
    className={`truva-logo-image ${className}`} 
    alt="TRUVA Logo" 
  />
);

// Helper components for SVG Icons (replacing external Lucide dependency)
const Icon = ({ name, size = 18, className = "" }) => {
  const icons = {
    film: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
        <line x1="7" y1="2" x2="7" y2="22"></line>
        <line x1="17" y1="2" x2="17" y2="22"></line>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <line x1="2" y1="7" x2="7" y2="7"></line>
        <line x1="2" y1="17" x2="7" y2="17"></line>
        <line x1="17" y1="17" x2="22" y2="17"></line>
        <line x1="17" y1="7" x2="22" y2="7"></line>
      </svg>
    ),
    spa: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
        <path d="M12 6a6 6 0 0 1 6 6c0 1.5-.5 3-1.5 4S13.5 18 12 18s-3.5-1-4.5-2S6 13.5 6 12a6 6 0 0 1 6-6z"></path>
        <circle cx="12" cy="12" r="2"></circle>
      </svg>
    ),
    court: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="2" y="3" width="20" height="18" rx="2" ry="2"></rect>
        <line x1="12" y1="3" x2="12" y2="21"></line>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <circle cx="12" cy="12" r="4"></circle>
      </svg>
    ),
    pool: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M2 6c.6 0 1.2-.2 1.6-.6L5 4.1C5.4 3.7 6 3.5 6.6 3.5c.6 0 1.2.2 1.6.6L9.6 5.4c.4.4 1 .6 1.6.6s1.2-.2 1.6-.6L14.2 4.1c.4-.4 1-.6 1.6-.6s1.2.2 1.6.6L19 5.4c.4.4 1 .6 1.6.6s1.2-.2 1.6-.6l.8-.8"></path>
        <path d="M2 12c.6 0 1.2-.2 1.6-.6L5 10.1C5.4 9.7 6 9.5 6.6 9.5c.6 0 1.2.2 1.6.6L9.6 11.4c.4.4 1 .6 1.6.6s1.2-.2 1.6-.6L14.2 10.1c.4-.4 1-.6 1.6-.6s1.2.2 1.6.6L19 11.4c.4.4 1 .6 1.6.6s1.2-.2 1.6-.6l.8-.8"></path>
        <path d="M2 18c.6 0 1.2-.2 1.6-.6L5 16.1C5.4 15.7 6 15.5 6.6 15.5c.6 0 1.2.2 1.6.6L9.6 17.4c.4.4 1 .6 1.6.6s1.2-.2 1.6-.6L14.2 16.1c.4-.4 1-.6 1.6-.6s1.2.2 1.6.6L19 17.4c.4.4 1 .6 1.6.6s1.2-.2 1.6-.6l.8-.8"></path>
      </svg>
    ),
    briefcase: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
      </svg>
    ),
    shrine: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2L2 22h20L12 2z"></path>
        <path d="M12 18v-4"></path>
        <path d="M10 14h4"></path>
      </svg>
    ),
    gym: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M6.5 6.5 17.5 17.5"></path>
        <path d="m2 21 3-3"></path>
        <path d="m19 6 3-3"></path>
        <path d="M3 13.5a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0z"></path>
        <path d="M14 10.5a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0z"></path>
      </svg>
    ),
    game: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="6" y1="12" x2="10" y2="12"></line>
        <line x1="8" y1="10" x2="8" y2="14"></line>
        <line x1="15" y1="13" x2="15.01" y2="13"></line>
        <line x1="18" y1="11" x2="18.01" y2="11"></line>
        <rect x="2" y="6" width="20" height="12" rx="3"></rect>
      </svg>
    ),
    plus: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
    ),
    trash: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      </svg>
    ),
    download: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
    ),
    print: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="6 9 6 2 18 2 18 9"></polyline>
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
        <rect x="6" y="14" width="12" height="8"></rect>
      </svg>
    ),
    key: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
      </svg>
    ),
    sparkles: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
        <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z"></path>
        <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"></path>
      </svg>
    ),
    home: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
      </svg>
    ),
    image: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <circle cx="8.5" cy="8.5" r="1.5"></circle>
        <polyline points="21 15 16 10 5 21"></polyline>
      </svg>
    ),
    info: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
      </svg>
    ),
    arrowRight: (
      <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
      </svg>
    )
  };
  return icons[name] || null;
};

// Default structures for new tables or sections
const createDefaultTable = (header = "New Property Section") => ({
  id: 'table_' + Math.random().toString(36).substr(2, 9),
  type: 'table',
  header: header,
  columns: ["UNIT NO.", "VASTU", "AREA", "PARKING", "PRICE (cr)"],
  rows: [
    ["101", "North Exit", "1200 sq ft", "1 Parking included", "5.50 Cr"]
  ],
  rowStyles: ["normal"], // 'normal' or 'divider'
  showBrokerage: false,
  headerStyle: "orange", // 'orange' | 'gray'
  footerNote: ""
});

// Default Mock Data for Page 1 (Front Page)
const initialPage1Data = {
  sections: [
    {
      id: 'sec_1',
      type: 'table',
      header: "Rustomjee Paramount Unit",
      columns: ["UNIT NO.", "VASTU", "AREA", "PARKING", "PRICE (cr)"],
      rows: [
        ["D 901", "East Exit", "1386.94 sq ft", "2 Parkings included", "9.68 Cr"]
      ],
      rowStyles: ["normal"],
      showBrokerage: false,
      headerStyle: "orange",
      footerNote: ""
    },
    {
      id: 'sec_4',
      type: 'table',
      header: "Rustomjee Seasons (Bandra East)",
      columns: ["UNIT NO.", "VASTU", "AREA", "PARKING", "PRICE (cr)"],
      rows: [
        ["B-1001", "North West Exit", "1414 sq ft Rera carpet area", "2 Covered Dependent", "10.68 Cr++"]
      ],
      rowStyles: ["normal"],
      showBrokerage: false,
      headerStyle: "orange",
      footerNote: ""
    },
    {
      id: 'sec_5',
      type: 'table',
      header: "K L Astoria Units (Bandra West)",
      columns: ["UNIT NO.", "VASTU", "AREA", "PARKING", "PRICE (cr)"],
      rows: [
        ["4 BHKs", "", "", "", ""],
        ["1702", "North Exit", "1735 sq ft Rera carpet area", "2 Parkings included", "19.21 Cr++"],
        ["1802", "North Exit", "1735 sq ft Rera carpet area", "2 Parkings included", "19.21 Cr++"],
        ["2102", "North Exit", "1735 sq ft Rera carpet area", "2 Parkings included", "19.21 Cr++"],
        ["PENTHOUSE 1", "", "", "", ""],
        ["1902 / 2002", "North Exit", "3420 sq ft Rera carpet area", "3 Parkings included", "39.96 Cr++"],
        ["PENTHOUSE 2", "", "", "", ""],
        ["2001 / 2101", "South Exit", "3330 sq ft Rera carpet area", "3 Parkings included", "39.96 Cr++"]
      ],
      rowStyles: ["divider", "normal", "normal", "normal", "divider", "normal", "divider", "normal"],
      showBrokerage: true,
      headerStyle: "orange",
      footerNote: ""
    },
    {
      id: 'sec_6',
      type: 'table',
      header: "Coming Soon for Sale",
      columns: ["", ""],
      rows: [
        ["Santacruz West", "Bandra East"],
        ["S Raheja Fairfield - Multiple Properties", "Serendipity - Multiple Units"]
      ],
      rowStyles: ["divider", "normal"],
      showBrokerage: true,
      headerStyle: "orange",
      footerNote: ""
    }
  ]
};

// Default Mock Data for Page 2 (Back Page)
const initialPage2Data = {
  subtitle: "Forum Serendipity BKC",
  bannerImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  sections: [
    {
      id: 'sec_t2_1',
      type: 'table',
      header: "Inventory Information",
      columns: ["SERIES", "UNIT", "VASTU", "TOTAL CARPET AREA"],
      rows: [
        ["A", "1,2,3,4,5,16", "South", "1465 sq ft"],
        ["B", "2,3,9,16", "South-West", "1467 sq ft"],
        ["C", "4,14", "North-West", "1482 sq ft"],
        ["D", "2,3,7,8,9,15", "North-East", "1548 sq ft"]
      ],
      rowStyles: ["normal", "normal", "normal", "normal"],
      showBrokerage: true,
      headerStyle: "orange",
      footerNote: "All of the above properties come with 2 tandem surface parking spaces."
    },
    {
      id: 'sec_t2_2',
      type: 'amenities_t2',
      title: "Amenities",
      items: [
        "Fully equipped fitness centre",
        "Yoga & meditation Deck",
        "Swimming pools & jacuzzi",
        "Sauna and steam suites",
        "Pickleball court",
        "Sky club",
        "Co-working space",
        "Banquet & pre-function area",
        "Kids play area & Library."
      ],
      images: [
        "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=300&q=80", // Playground
        "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=300&q=80", // Gym
        "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=300&q=80", // Swimming Pool
        "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=300&q=80", // Garden
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=300&q=80"  // Interior/Lounge
      ]
    }
  ]
};

function App() {
  const [docData, setDocData] = React.useState({
    logoText: "TRUVA",
    title: "List of Truva Homes for Sale",
    qrLink: "https://truva.in",
    footerHeading: "For property updates and more",
    footerBtnText: "Scan to Explore",
    documentMode: "both", // 'front' | 'back' | 'both'
    exportSizeOption: "custom", // 'a4' | 'custom'
    page1: initialPage1Data,
    page2: initialPage2Data
  });
  
  const [apiKey, setApiKey] = React.useState(localStorage.getItem('gemini_api_key') || '');
  const [showApiKeyModal, setShowApiKeyModal] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isExporting, setIsExporting] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('content'); // 'content' | 'settings' | 'ocr'
  const [ocrImage, setOcrImage] = React.useState(null);
  const [ocrImageBase64, setOcrImageBase64] = React.useState('');
  const [pasteText, setPasteText] = React.useState('');
  const [statusMessage, setStatusMessage] = React.useState('');

  // General field updater
  const updateField = (field, value) => {
    setDocData(prev => ({ ...prev, [field]: value }));
  };

  // Page 2 specific banner field updater
  const updatePage2Field = (field, value) => {
    setDocData(prev => ({
      ...prev,
      page2: { ...prev.page2, [field]: value }
    }));
  };

  // Update cell values in visual preview
  const handleCellBlur = (pageKey, sectionId, rowIndex, colIndex, val) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        const nextRows = sec.rows.map((row, rIdx) => {
          if (rIdx !== rowIndex) return row;
          return row.map((cell, cIdx) => cIdx === colIndex ? val : cell);
        });
        return { ...sec, rows: nextRows };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Update header text of table / amenities grid
  const handleTableHeaderBlur = (pageKey, sectionId, val) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        return { ...sec, header: val };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Toggle Table Header color style (orange vs gray)
  const toggleHeaderStyle = (pageKey, sectionId) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        return {
          ...sec,
          headerStyle: sec.headerStyle === 'gray' ? 'orange' : 'gray'
        };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Update column header text
  const handleColumnHeaderBlur = (pageKey, sectionId, colIndex, val) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        const nextCols = sec.columns.map((col, cIdx) => cIdx === colIndex ? val : col);
        return { ...sec, columns: nextCols };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Edit amenities list item (Template 2)
  const handleAmenityItemBlur = (pageKey, sectionId, itemIndex, val) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        const nextItems = sec.items.map((item, idx) => idx === itemIndex ? val : item);
        return { ...sec, items: nextItems };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Edit amenities icon text (Template 1)
  const handleAmenityIconTextBlur = (pageKey, sectionId, itemIndex, val) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        const nextItems = sec.items.map((item, idx) => idx === itemIndex ? { ...item, text: val } : item);
        return { ...sec, items: nextItems };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Cycle amenity icon on click (Template 1)
  const cycleAmenityIcon = (pageKey, sectionId, itemIdx) => {
    const iconList = ['film', 'spa', 'court', 'pool', 'briefcase', 'shrine', 'gym', 'game'];
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        const nextItems = sec.items.map((item, idx) => {
          if (idx !== itemIdx) return item;
          const curIdx = iconList.indexOf(item.icon);
          const nextIcon = iconList[(curIdx + 1) % iconList.length];
          return { ...item, icon: nextIcon };
        });
        return { ...sec, items: nextItems };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Delete amenity item (Template 1)
  const deleteAmenityItem = (pageKey, sectionId, itemIdx) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        return {
          ...sec,
          items: sec.items.filter((_, idx) => idx !== itemIdx)
        };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Add new amenity item to grid (Template 1)
  const addAmenityItem = (pageKey, sectionId) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        return {
          ...sec,
          items: [...sec.items, { icon: 'spa', text: 'New Amenity' }]
        };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Change style of row (normal vs divider)
  const toggleRowStyle = (pageKey, sectionId, rowIndex) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        const nextStyles = sec.rowStyles.map((style, rIdx) => {
          if (rIdx !== rowIndex) return style;
          return style === 'divider' ? 'normal' : 'divider';
        });
        return { ...sec, rowStyles: nextStyles };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Toggle brokerage ribbon badge
  const toggleBrokerage = (pageKey, sectionId) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        return { ...sec, showBrokerage: !sec.showBrokerage };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Toggle table note visibility (adds default template if none exists)
  const toggleTableNote = (pageKey, sectionId) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        const hasNote = sec.footerNote !== undefined && sec.footerNote !== null && sec.footerNote !== '';
        return {
          ...sec,
          footerNote: hasNote ? '' : 'All of the above properties come with 2 tandem surface parking spaces.'
        };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Add row to table at specific index
  const addRowAt = (pageKey, sectionId, rowIndex) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        const numCols = sec.columns.length;
        const newRow = Array(numCols).fill("New Cell");
        
        const nextRows = [...sec.rows];
        nextRows.splice(rowIndex, 0, newRow);
        
        const nextStyles = [...sec.rowStyles];
        nextStyles.splice(rowIndex, 0, 'normal');
        
        return {
          ...sec,
          rows: nextRows,
          rowStyles: nextStyles
        };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Remove row from table
  const deleteRow = (pageKey, sectionId, rowIndex) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        if (sec.rows.length <= 1) return sec; // Prevent empty tables
        return {
          ...sec,
          rows: sec.rows.filter((_, idx) => idx !== rowIndex),
          rowStyles: sec.rowStyles.filter((_, idx) => idx !== rowIndex)
        };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Move row up or down in list
  const moveRow = (pageKey, sectionId, rowIndex, direction) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        const targetIdx = rowIndex + direction;
        if (targetIdx < 0 || targetIdx >= sec.rows.length) return sec;
        
        const nextRows = [...sec.rows];
        const nextStyles = [...sec.rowStyles];
        
        // Swap rows
        const tempRow = nextRows[rowIndex];
        nextRows[rowIndex] = nextRows[targetIdx];
        nextRows[targetIdx] = tempRow;
        
        // Swap styles
        const tempStyle = nextStyles[rowIndex];
        nextStyles[rowIndex] = nextStyles[targetIdx];
        nextStyles[targetIdx] = tempStyle;
        
        return { ...sec, rows: nextRows, rowStyles: nextStyles };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Add column to table at specific index
  const addColumnAt = (pageKey, sectionId, colIndex) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        const nextCols = [...sec.columns];
        nextCols.splice(colIndex, 0, "NEW COL");
        
        const nextRows = sec.rows.map(row => {
          const nextRow = [...row];
          nextRow.splice(colIndex, 0, "");
          return nextRow;
        });
        
        return {
          ...sec,
          columns: nextCols,
          rows: nextRows
        };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Remove column from table
  const deleteColumn = (pageKey, sectionId, colIndex) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = page.sections.map(sec => {
        if (sec.id !== sectionId) return sec;
        if (sec.columns.length <= 1) return sec;
        return {
          ...sec,
          columns: sec.columns.filter((_, idx) => idx !== colIndex),
          rows: sec.rows.map(row => row.filter((_, idx) => idx !== colIndex))
        };
      });
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Split table at specific row index into two separate sections
  const splitTableAt = (pageKey, sectionId, rowIndex) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const targetSecIdx = page.sections.findIndex(s => s.id === sectionId);
      if (targetSecIdx === -1) return prev;

      const sec = page.sections[targetSecIdx];
      if (sec.type !== 'table') return prev;

      const rowsPartA = sec.rows.slice(0, rowIndex);
      const rowsPartB = sec.rows.slice(rowIndex);

      const stylesPartA = sec.rowStyles.slice(0, rowIndex);
      const stylesPartB = sec.rowStyles.slice(rowIndex);

      // Modify the original section
      const updatedOriginal = {
        ...sec,
        rows: rowsPartA,
        rowStyles: stylesPartA
      };

      // Create the split contd table
      const splitSection = {
        id: 'table_' + Math.random().toString(36).substr(2, 9),
        type: 'table',
        header: `${sec.header} (Contd.)`,
        columns: [...sec.columns],
        rows: rowsPartB,
        rowStyles: stylesPartB,
        showBrokerage: false,
        headerStyle: sec.headerStyle,
        footerNote: sec.footerNote
      };

      const nextSections = [...page.sections];
      // Replace the original and splice the split block right below it
      nextSections.splice(targetSecIdx, 1, updatedOriginal, splitSection);

      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Insert Table Section at specific position
  const insertTableSectionAt = (pageKey, index) => {
    const newSec = createDefaultTable();
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = [...page.sections];
      nextSections.splice(index, 0, newSec);
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Insert Separator Section at specific position
  const insertSeparatorAt = (pageKey, index) => {
    const newSec = { id: 'dotted_' + Math.random(), type: 'dotted_line' };
    setDocData(prev => {
      const page = prev[pageKey];
      const nextSections = [...page.sections];
      nextSections.splice(index, 0, newSec);
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Remove section
  const deleteSection = (pageKey, sectionId) => {
    setDocData(prev => {
      const page = prev[pageKey];
      return {
        ...prev,
        [pageKey]: {
          ...page,
          sections: page.sections.filter(sec => sec.id !== sectionId)
        }
      };
    });
  };

  // Move entire section up or down in document
  const moveSection = (pageKey, idx, direction) => {
    setDocData(prev => {
      const page = prev[pageKey];
      const targetIdx = idx + direction;
      if (targetIdx < 0 || targetIdx >= page.sections.length) return prev;
      
      const nextSections = [...page.sections];
      const temp = nextSections[idx];
      nextSections[idx] = nextSections[targetIdx];
      nextSections[targetIdx] = temp;
      
      return {
        ...prev,
        [pageKey]: { ...page, sections: nextSections }
      };
    });
  };

  // Handle local image file uploading for banner cover and grid
  const handleImageUpload = (e, target, index = 0) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const base64Url = uploadEvent.target.result;
      if (target === 'banner') {
        updatePage2Field('bannerImage', base64Url);
      } else if (target === 'amenity') {
        setDocData(prev => {
          const nextSections = prev.page2.sections.map(sec => {
            if (sec.type !== 'amenities_t2') return sec;
            const nextImages = [...sec.images];
            nextImages[index] = base64Url;
            return { ...sec, images: nextImages };
          });
          return {
            ...prev,
            page2: { ...prev.page2, sections: nextSections }
          };
        });
      }
    };
    reader.readAsDataURL(file);
  };

  // Excel / CSV File Uploader & Client-Side Parser
  const handleExcelUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsLoading(true);
    setStatusMessage(`Reading file ${file.name}...`);

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = evt.target.result;
        
        let columns = [];
        let rows = [];

        if (file.name.endsWith('.csv')) {
          // Parse CSV file as text
          const text = new TextDecoder().decode(data);
          const lines = text.split(/\r?\n/).map(line => line.trim()).filter(line => line !== '');
          if (lines.length === 0) {
            throw new Error('CSV file is empty.');
          }

          // Autodetect delimiter
          let separator = ',';
          if (lines[0].includes('\t')) {
            separator = '\t';
          } else if (lines[0].includes(';')) {
            separator = ';';
          } else if (lines[0].includes('|')) {
            separator = '|';
          }

          const parsedRows = lines.map(line => line.split(separator).map(cell => cell.trim()));
          columns = parsedRows[0];
          rows = parsedRows.slice(1);
        } else {
          // Parse Excel (.xlsx, .xls) using SheetJS
          const workbook = XLSX.read(data, { type: 'binary' });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          
          // Convert worksheet to a 2D array (header: 1 forces array of arrays)
          const sheetArray = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
          if (sheetArray.length === 0) {
            throw new Error('Excel sheet is empty.');
          }

          // Convert all cell values to strings, fallback to empty string
          const cleanArray = sheetArray.map(row => row.map(cell => cell !== null && cell !== undefined ? String(cell).trim() : ''));
          columns = cleanArray[0];
          rows = cleanArray.slice(1);
        }

        const newSection = {
          id: 'table_' + Math.random().toString(36).substr(2, 9),
          type: 'table',
          header: file.name.substring(0, file.name.lastIndexOf('.')) || "Imported Spreadsheet Section",
          columns: columns,
          rows: rows,
          rowStyles: Array(rows.length).fill('normal'),
          showBrokerage: false,
          headerStyle: "orange",
          footerNote: ""
        };

        const targetPage = docData.documentMode === 'back' ? 'page2' : 'page1';

        setDocData(prev => ({
          ...prev,
          [targetPage]: {
            ...prev[targetPage],
            sections: [newSection] // OVERWRITE existing sections!
          }
        }));

        setStatusMessage(`File ${file.name} successfully parsed! Showing only imported content.`);
        e.target.value = ''; // Reset file input
      } catch (err) {
        console.error(err);
        setStatusMessage(`Import failed: ${err.message}`);
      } finally {
        setIsLoading(false);
      }
    };

    if (file.name.endsWith('.csv')) {
      reader.readAsArrayBuffer(file);
    } else {
      reader.readAsBinaryString(file);
    }
  };

  // Excel / PDF Copy-Paste Local Importer Parser
  const handleImportTextTable = () => {
    if (!pasteText.trim()) {
      setStatusMessage('Please paste some table rows first.');
      return;
    }

    const lines = pasteText.split(/\r?\n/).map(line => line.trim()).filter(line => line !== '');
    if (lines.length === 0) {
      setStatusMessage('No readable lines found.');
      return;
    }

    // Autodetect separator: check tabs, semicolons, pipes, then commas
    let separator = '\t';
    if (lines[0].includes('\t')) {
      separator = '\t';
    } else if (lines[0].includes(';')) {
      separator = ';';
    } else if (lines[0].includes('|')) {
      separator = '|';
    } else if (lines[0].includes(',')) {
      separator = ',';
    }

    const parsedRows = lines.map(line => line.split(separator).map(cell => cell.trim()));
    
    let columns = [];
    let rows = [];

    if (parsedRows.length === 1) {
      // Single row paste
      const row = parsedRows[0];
      columns = Array(row.length).fill("COL");
      rows = [row];
    } else {
      columns = parsedRows[0];
      rows = parsedRows.slice(1);
    }

    const newSection = {
      id: 'table_' + Math.random().toString(36).substr(2, 9),
      type: 'table',
      header: "Imported Spreadsheet Section",
      columns: columns,
      rows: rows,
      rowStyles: Array(rows.length).fill('normal'),
      showBrokerage: false,
      headerStyle: "orange",
      footerNote: ""
    };

    // Determine target page
    const targetPage = docData.documentMode === 'back' ? 'page2' : 'page1';

    setDocData(prev => ({
      ...prev,
      [targetPage]: {
        ...prev[targetPage],
        sections: [newSection] // OVERWRITE existing sections!
      }
    }));

    setStatusMessage(`Spreadsheet table successfully parsed! Showing only imported content.`);
    setPasteText('');
  };

  // OCR Image Paste Handler
  const handleOcrPaste = (e) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        const blob = items[i].getAsFile();
        const reader = new FileReader();
        reader.onload = (loadEvent) => {
          setOcrImage(loadEvent.target.result);
          setOcrImageBase64(loadEvent.target.result.split(',')[1]);
          setStatusMessage('Screenshot pasted successfully! Click "Analyze Screenshot" to proceed.');
        };
        reader.readAsDataURL(blob);
        break;
      }
    }
  };

  // OCR Image File Upload Handler
  const handleOcrFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      setOcrImage(loadEvent.target.result);
      setOcrImageBase64(loadEvent.target.result.split(',')[1]);
      setStatusMessage('File loaded successfully! Click "Analyze Screenshot" to proceed.');
    };
    reader.readAsDataURL(file);
  };

  // Gemini API Table OCR Parser Call (appends to page 1 by default, or active layout)
  const handleAnalyzeTable = async () => {
    if (!apiKey) {
      setShowApiKeyModal(true);
      return;
    }
    if (!ocrImageBase64) {
      setStatusMessage('Please paste or upload a screenshot first.');
      return;
    }

    setIsLoading(true);
    setStatusMessage('Analyzing screenshot using Gemini...');

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Analyze the table in this image. Extract the table headers, data rows, and the table title/header.
                    Return the extracted data in strict JSON format matching this schema:
                    {
                      "title": "Table Title",
                      "columns": ["Col1", "Col2", ...],
                      "rows": [
                        ["Row1Val1", "Row1Val2", ...],
                        ["Row2Val1", "Row2Val2", ...]
                      ],
                      "rowStyles": ["normal", "normal", ...]
                    }
                    Note: If there are rows that serve as section subheaders (e.g. they span columns or divide sections), place the subheader text in the first element of the row array like ["SUBHEADER TEXT", "", ""], and set the corresponding rowStyles index to "divider".
                    Return ONLY the JSON string. Do not wrap it in markdown code blocks or add explanations. Output valid JSON.`
                  },
                  {
                    inlineData: {
                      mimeType: "image/png",
                      data: ocrImageBase64
                    }
                  }
                ]
              }
            ]
          })
        }
      );

      if (!response.ok) {
        throw new Error(`Gemini API Error: Status ${response.status}`);
      }

      const result = await response.json();
      const rawText = result.candidates?.[0]?.content?.parts?.[0]?.text || '';
      
      // Clean up markdown block if model output includes it
      let cleanJsonText = rawText.trim();
      if (cleanJsonText.startsWith("```")) {
        cleanJsonText = cleanJsonText.replace(/^```json\s*/, '').replace(/```$/, '').trim();
      }

      const parsedTable = JSON.parse(cleanJsonText);
      
      // Map parsed data to our section schema
      const newSection = {
        id: 'table_' + Math.random().toString(36).substr(2, 9),
        type: 'table',
        header: parsedTable.title || "Extracted Table",
        columns: parsedTable.columns || ["COL 1", "COL 2"],
        rows: parsedTable.rows || [["", ""]],
        rowStyles: parsedTable.rowStyles || Array(parsedTable.rows?.length || 1).fill('normal'),
        showBrokerage: false,
        headerStyle: "orange",
        footerNote: ""
      };

      // Determine target page
      const targetPage = docData.documentMode === 'back' ? 'page2' : 'page1';

      setDocData(prev => ({
        ...prev,
        [targetPage]: {
          ...prev[targetPage],
          sections: [newSection] // OVERWRITE existing sections!
        }
      }));

      setStatusMessage(`Table successfully extracted! Showing only imported content.`);
      setOcrImage(null);
      setOcrImageBase64('');
    } catch (err) {
      console.error(err);
      setStatusMessage(`Extraction failed: ${err.message}. Double-check your API key and try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  // Export PDF functionality using html2pdf.js with dynamic layouts and custom sizing
  const exportPDF = () => {
    const element = document.getElementById('flyer-preview-page');
    if (!element) return;
    
    setIsLoading(true);
    setIsExporting(true);
    
    const sizeMode = docData.exportSizeOption || 'custom';
    
    // Tiny delay to ensure React commits the .export-mode styles to DOM
    setTimeout(() => {
      const containers = document.querySelectorAll('.page-container');
      const wrappers = document.querySelectorAll('.page-content-wrapper');
      
      let finalFormat = 'a4';

      if (sizeMode === 'custom') {
        // Measure maximum height of active wrappers to configure dynamic custom height
        let maxHeightPx = 1123;
        wrappers.forEach(wrap => {
          // scrollHeight + 45px padding + 20px extra safe buffer for padding/rendering offsets
          const actualHeight = wrap.scrollHeight + 65; 
          if (actualHeight > maxHeightPx) {
            maxHeightPx = actualHeight;
          }
        });

        // Set all page containers to this custom height
        containers.forEach(container => {
          container.dataset.origHeight = container.style.height;
          container.dataset.origMaxHeight = container.style.maxHeight;
          container.dataset.origMinHeight = container.style.minHeight;
          
          container.style.height = `${maxHeightPx}px`;
          container.style.maxHeight = `${maxHeightPx}px`;
          container.style.minHeight = `${maxHeightPx}px`;
        });

        // Convert custom container pixel height to mm (width is locked to 794px = 210mm)
        const heightMm = (maxHeightPx / 794) * 210;
        finalFormat = [210, heightMm];
      } else {
        // Strict A4 scale-to-fit mode
        containers.forEach(container => {
          container.dataset.origHeight = container.style.height;
          container.dataset.origMaxHeight = container.style.maxHeight;
          container.dataset.origMinHeight = container.style.minHeight;
          
          container.style.height = '1123px';
          container.style.maxHeight = '1123px';
          container.style.minHeight = '1123px';
        });

        wrappers.forEach(wrap => {
          wrap.style.transform = 'none';
          wrap.style.transformOrigin = 'initial';
          wrap.style.width = '100%';
          wrap.style.height = 'auto';

          const contentHeight = wrap.scrollHeight;
          const maxHeight = 1078; // 1123px (A4 height) - 45px (top padding)
          if (contentHeight > maxHeight) {
            const scale = maxHeight / contentHeight;
            wrap.style.transform = `scale(${scale})`;
            wrap.style.transformOrigin = 'top left';
            wrap.style.width = `${100 / scale}%`;
          }
        });
        finalFormat = 'a4';
      }

      const opt = {
        margin:       0,
        filename:     `${docData.title.toLowerCase().replace(/\s+/g, '-')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 3, useCORS: true, logging: false },
        jsPDF:        { unit: 'mm', format: finalFormat, orientation: 'portrait' },
        pagebreak:    { mode: 'legacy' }
      };
      
      html2pdf()
        .set(opt)
        .from(element)
        .save()
        .then(() => {
          setIsLoading(false);
          setIsExporting(false);
          
          // Revert container style changes
          containers.forEach(container => {
            container.style.height = container.dataset.origHeight || '';
            container.style.maxHeight = container.dataset.origMaxHeight || '';
            container.style.minHeight = container.dataset.origMinHeight || '';
          });

          // Revert wrappers style changes
          wrappers.forEach(wrap => {
            wrap.style.transform = 'none';
            wrap.style.transformOrigin = 'initial';
            wrap.style.width = '100%';
          });
        })
        .catch((err) => {
          console.error(err);
          setIsLoading(false);
          setIsExporting(false);
          
          // Revert container style changes
          containers.forEach(container => {
            container.style.height = container.dataset.origHeight || '';
            container.style.maxHeight = container.dataset.origMaxHeight || '';
            container.style.minHeight = container.dataset.origMinHeight || '';
          });

          // Revert wrappers style changes
          wrappers.forEach(wrap => {
            wrap.style.transform = 'none';
            wrap.style.transformOrigin = 'initial';
            wrap.style.width = '100%';
          });
          
          alert('PDF Export failed. Try using the Print dialog instead.');
        });
    }, 150);
  };

  const saveApiKey = (key) => {
    localStorage.setItem('gemini_api_key', key);
    setApiKey(key);
    setShowApiKeyModal(false);
  };

  // Section Render Engine Helper (reusable for both page 1 and page 2 content lists)
  const renderPageSections = (sections, pageKey) => {
    return sections.map((sec, secIdx) => {
      let element = null;

      if (sec.type === 'table') {
        element = (
          <div className="doc-section truva-table-container">
            
            {/* Brokerage Ribbon Badge */}
            {sec.showBrokerage && (
              <div className="brokerage-badge"></div>
            )}

            <table className="truva-table">
              <thead>
                <tr>
                  <th 
                    colSpan={sec.columns.length} 
                    className={`table-main-header ${sec.headerStyle === 'gray' ? 'header-gray' : ''}`}
                  >
                    <div 
                      className="editable-cell"
                      contentEditable 
                      suppressContentEditableWarning 
                      onBlur={(e) => handleTableHeaderBlur(pageKey, sec.id, e.target.innerText)}
                    >
                      {sec.header}
                    </div>

                    {/* DIRECT HEADER FLOATING CONTROLS FLOATED RIGHT (UNIFIED SIDE-PANEL) */}
                    <div className="row-action-panel editor-only-ui" style={{ right: '-95px' }}>
                      <button className="doc-action-btn secondary" onClick={() => moveSection(pageKey, secIdx, -1)} title="Move Table Up">↑</button>
                      <button className="doc-action-btn secondary" onClick={() => moveSection(pageKey, secIdx, 1)} title="Move Table Down">↓</button>
                      <button className="doc-action-btn secondary" onClick={() => toggleHeaderStyle(pageKey, sec.id)} title="Toggle Header Style (Orange vs Gray)">⇄ style</button>
                      <button className={`doc-action-btn ${sec.showBrokerage ? 'success' : 'secondary'}`} onClick={() => toggleBrokerage(pageKey, sec.id)} title="Toggle 2% Brokerage Stamp">Stamp</button>
                      <button className={`doc-action-btn ${sec.footerNote ? 'success' : 'secondary'}`} onClick={() => toggleTableNote(pageKey, sec.id)} title="Toggle Table Footer Note">{sec.footerNote ? 'Note' : '＋ Note'}</button>
                      <button className="doc-action-btn danger" onClick={() => deleteSection(pageKey, sec.id)} title="Delete Entire Table">×</button>
                    </div>
                  </th>
                </tr>
                {/* Render column headers only if at least one header text is not empty */}
                {sec.columns.some(col => col.trim() !== '') && (
                  <tr className="column-headers">
                    {sec.columns.map((col, colIdx) => (
                      <th key={colIdx}>
                        {/* INLINE COLUMN ADD/DELETE ON HOVER */}
                        <div className="col-action-container editor-only-ui">
                          <button className="col-action-btn" onClick={() => addColumnAt(pageKey, sec.id, colIdx + 1)} title="Insert Column Right">＋</button>
                          <button className="col-action-btn delete" onClick={() => deleteColumn(pageKey, sec.id, colIdx)} title="Delete Column">×</button>
                        </div>
                        <div
                          className="editable-cell"
                          contentEditable 
                          suppressContentEditableWarning 
                          onBlur={(e) => handleColumnHeaderBlur(pageKey, sec.id, colIdx, e.target.innerText)}
                        >
                          {col}
                        </div>
                      </th>
                    ))}
                  </tr>
                )}
              </thead>
              <tbody>
                {sec.rows.map((row, rIdx) => {
                  const isDivider = sec.rowStyles[rIdx] === 'divider';
                  
                  // Shared Row Hover Action Overlay (Placed outside editable areas)
                  const rowActionControls = (
                    <div className="row-action-panel editor-only-ui">
                      <button className="doc-action-btn secondary" onClick={() => moveRow(pageKey, sec.id, rIdx, -1)} title="Move Row Up">↑</button>
                      <button className="doc-action-btn secondary" onClick={() => moveRow(pageKey, sec.id, rIdx, 1)} title="Move Row Down">↓</button>
                      <button className={`doc-action-btn ${isDivider ? 'success' : 'secondary'}`} onClick={() => toggleRowStyle(pageKey, sec.id, rIdx)} title="Toggle Row style">⇄ style</button>
                      {rIdx > 0 && (
                        <button className="doc-action-btn secondary" onClick={() => splitTableAt(pageKey, sec.id, rIdx)} title="Split Table At This Row">✂ Split</button>
                      )}
                      <button className="doc-action-btn secondary" onClick={() => addRowAt(pageKey, sec.id, rIdx + 1)} title="Insert Row Below">＋</button>
                      <button className="doc-action-btn danger" onClick={() => deleteRow(pageKey, sec.id, rIdx)} title="Delete Row">×</button>
                    </div>
                  );

                  if (isDivider) {
                    return (
                      <tr key={rIdx} className="section-divider">
                        <td colSpan={sec.columns.length} style={{ position: 'relative' }}>
                          <div
                            className="editable-cell-content"
                            contentEditable 
                            suppressContentEditableWarning 
                            onBlur={(e) => handleCellBlur(pageKey, sec.id, rIdx, 0, e.target.innerText)}
                            style={{ outline: 'none', width: '100%', minHeight: '18px' }}
                          >
                            {row[0]}
                          </div>
                          {rowActionControls}
                        </td>
                      </tr>
                    );
                  }
                  return (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} style={{ position: 'relative' }}>
                          <div
                            className="editable-cell-content"
                            contentEditable 
                            suppressContentEditableWarning 
                            onBlur={(e) => handleCellBlur(pageKey, sec.id, rIdx, cIdx, e.target.innerText)}
                            style={{ outline: 'none', width: '100%', minHeight: '18px' }}
                          >
                            {cell}
                          </div>
                          {cIdx === row.length - 1 && rowActionControls}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Quick inline controls to append rows/columns below the table */}
            <div className="table-bottom-actions editor-only-ui">
              <button className="doc-action-btn secondary btn-small" onClick={() => addRowAt(pageKey, sec.id, sec.rows.length)}>＋ Add Row</button>
              <button className="doc-action-btn secondary btn-small" style={{ marginLeft: '5px' }} onClick={() => addColumnAt(pageKey, sec.id, sec.columns.length)}>＋ Add Column</button>
            </div>

            {/* CONDITIONAL TABLE FOOTER NOTE (Render only if footerNote is non-empty) */}
            {sec.footerNote && (
              <div 
                className="table-footer-note"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => {
                  const val = e.target.innerText;
                  setDocData(prev => {
                    const page = prev[pageKey];
                    const nextSections = page.sections.map(s => s.id === sec.id ? { ...s, footerNote: val } : s);
                    return { ...prev, [pageKey]: { ...page, sections: nextSections } };
                  });
                }}
                placeholder="Click to add table footer notes..."
                style={{ outline: 'none', minHeight: '14px' }}
              >
                {sec.footerNote}
              </div>
            )}
          </div>
        );
      }

      if (sec.type === 'amenities_t1') {
        element = (
          <div className="doc-section truva-table-container">
            {/* UNIFIED AMENITIES HEADER ROW MATCHING TABLE LAYOUT */}
            <div className={`table-main-header ${sec.headerStyle === 'gray' ? 'header-gray' : ''}`} style={{ width: '100%', padding: '12px', textAlign: 'center', fontWeight: 'bold', fontSize: '17px', color: '#ffffff', position: 'relative' }}>
              <div 
                className="editable-cell"
                contentEditable 
                suppressContentEditableWarning 
                onBlur={(e) => handleTableHeaderBlur(pageKey, sec.id, e.target.innerText)}
              >
                {sec.header || "Amenities"}
              </div>

              {/* Header Action panel floated to the right exactly like tables */}
              <div className="row-action-panel editor-only-ui" style={{ right: '-95px' }}>
                <button className="doc-action-btn secondary" onClick={() => moveSection(pageKey, secIdx, -1)} title="Move Amenities Up">↑</button>
                <button className="doc-action-btn secondary" onClick={() => moveSection(pageKey, secIdx, 1)} title="Move Amenities Down">↓</button>
                <button className="doc-action-btn secondary" onClick={() => toggleHeaderStyle(pageKey, sec.id)} title="Toggle Header Style (Orange vs Gray)">⇄ style</button>
                <button className="doc-action-btn danger" onClick={() => deleteSection(pageKey, sec.id)} title="Delete Section">×</button>
              </div>
            </div>
            
            <div className="amenities-grid-t1">
              {sec.items.map((item, itemIdx) => (
                <div key={itemIdx} className="amenity-cell-t1">
                  
                  {/* EDITABLE AMENITY CELLS: CLICK TO CYCLE ICON */}
                  <div 
                    className="amenity-icon-click" 
                    onClick={() => cycleAmenityIcon(pageKey, sec.id, itemIdx)}
                    title="Click to cycle icon"
                  >
                    <Icon name={item.icon} size={15} />
                  </div>
                  
                  <span 
                    contentEditable 
                    suppressContentEditableWarning 
                    onBlur={(e) => handleAmenityIconTextBlur(pageKey, sec.id, itemIdx, e.target.innerText)}
                    style={{ outline: 'none' }}
                  >
                    {item.text}
                  </span>

                  {/* HOVER DELETE BUTTON FOR AMENITY */}
                  <button 
                    className="col-action-btn delete editor-only-ui" 
                    style={{ position: 'absolute', top: '2px', right: '2px', width: '15px', height: '15px', fontSize: '8px' }}
                    onClick={() => deleteAmenityItem(pageKey, sec.id, itemIdx)}
                    title="Delete Amenity"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            {/* In-preview control to append new amenities (Matches Table Bottom Actions style) */}
            <div className="table-bottom-actions editor-only-ui">
              <button 
                className="doc-action-btn secondary btn-small"
                onClick={() => addAmenityItem(pageKey, sec.id)}
              >
                ＋ Add Amenity
              </button>
            </div>
          </div>
        );
      }

      if (sec.type === 'amenities_t2') {
        element = (
          <div className="doc-section truva-table-container">
            {/* UNIFIED AMENITIES HEADER FOR LAYOUT 2 AS WELL */}
            <div className={`table-main-header ${sec.headerStyle === 'gray' ? 'header-gray' : ''}`} style={{ width: '100%', padding: '12px', textAlign: 'center', fontWeight: 'bold', fontSize: '17px', color: '#ffffff', position: 'relative' }}>
              <div 
                className="editable-cell"
                contentEditable 
                suppressContentEditableWarning 
                onBlur={(e) => {
                  const val = e.target.innerText;
                  setDocData(prev => {
                    const nextSections = prev.page2.sections.map(s => s.id === sec.id ? { ...s, title: val } : s);
                    return { ...prev, page2: { ...prev.page2, sections: nextSections } };
                  });
                }}
              >
                {sec.title || "Amenities"}
              </div>

              {/* Side action controls */}
              <div className="row-action-panel editor-only-ui" style={{ right: '-95px' }}>
                <button className="doc-action-btn secondary" onClick={() => moveSection(pageKey, secIdx, -1)} title="Move Amenities Up">↑</button>
                <button className="doc-action-btn secondary" onClick={() => moveSection(pageKey, secIdx, 1)} title="Move Amenities Down">↓</button>
                <button className="doc-action-btn secondary" onClick={() => toggleHeaderStyle(pageKey, sec.id)} title="Toggle Header Style (Orange vs Gray)">⇄ style</button>
                <button className="doc-action-btn danger" onClick={() => deleteSection(pageKey, sec.id)} title="Delete Section">×</button>
              </div>
            </div>

            <div className="amenities-container-t2">
              {/* Left Column Stack (2 images) */}
              <div className="amenities-photos-stack">
                <div className="amenities-photo-wrapper">
                  <img src={sec.images[0]} alt="Amenity 1" className="amenities-photo" />
                  <label className="photo-upload-overlay">
                    Upload Photo
                    <input 
                      type="file" 
                      accept="image/*" 
                      style={{ display: 'none' }} 
                      onChange={(e) => handleImageUpload(e, 'amenity', 0)} 
                    />
                  </label>
                </div>
                <div className="amenities-photo-wrapper">
                  <img src={sec.images[1]} alt="Amenity 2" className="amenities-photo" />
                  <label className="photo-upload-overlay">
                    Upload Photo
                    <input 
                      type="file" 
                      accept="image/*" 
                      style={{ display: 'none' }} 
                      onChange={(e) => handleImageUpload(e, 'amenity', 1)} 
                    />
                  </label>
                </div>
              </div>

              {/* Middle List Card (Without the duplicate header inside the card) */}
              <div className="amenities-text-card" style={{ border: 'none' }}>
                <ul className="amenities-list-t2">
                  {sec.items.map((item, itemIdx) => (
                    <li 
                      key={itemIdx}
                      contentEditable 
                      suppressContentEditableWarning 
                      onBlur={(e) => handleAmenityItemBlur(pageKey, sec.id, itemIdx, e.target.innerText)}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column Stack (3 images) */}
              <div className="amenities-photos-stack">
                <div className="amenities-photo-wrapper" style={{ flex: '1.2' }}>
                  <img src={sec.images[2]} alt="Amenity 3" className="amenities-photo" />
                  <label className="photo-upload-overlay">
                    Upload Photo
                    <input 
                      type="file" 
                      accept="image/*" 
                      style={{ display: 'none' }} 
                      onChange={(e) => handleImageUpload(e, 'amenity', 2)} 
                    />
                  </label>
                </div>
                <div className="amenities-photo-wrapper">
                  <img src={sec.images[3]} alt="Amenity 4" className="amenities-photo" />
                  <label className="photo-upload-overlay">
                    Upload Photo
                    <input 
                      type="file" 
                      accept="image/*" 
                      style={{ display: 'none' }} 
                      onChange={(e) => handleImageUpload(e, 'amenity', 3)} 
                    />
                  </label>
                </div>
                <div className="amenities-photo-wrapper">
                  <img src={sec.images[4]} alt="Amenity 5" className="amenities-photo" />
                  <label className="photo-upload-overlay">
                    Upload Photo
                    <input 
                      type="file" 
                      accept="image/*" 
                      style={{ display: 'none' }} 
                      onChange={(e) => handleImageUpload(e, 'amenity', 4)} 
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        );
      }

      if (sec.type === 'dotted_line') {
        element = (
          <div style={{ position: 'relative' }}>
            <div className="table-header-controls editor-only-ui" style={{ right: '-95px', top: '50%', transform: 'translateY(-50%)', left: 'auto', opacity: 1, pointerEvents: 'auto', display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <button className="doc-action-btn secondary" onClick={() => moveSection(pageKey, secIdx, -1)}>↑</button>
              <button className="doc-action-btn secondary" onClick={() => moveSection(pageKey, secIdx, 1)}>↓</button>
              <button className="doc-action-btn danger" onClick={() => deleteSection(pageKey, sec.id)}>×</button>
            </div>
            <div className="dotted-separator"></div>
          </div>
        );
      }

      return (
        <React.Fragment key={sec.id}>
          {element}
          {/* Insertion bar rendered dynamically after each section block */}
          <div className="section-insert-bar editor-only-ui">
            <div className="section-insert-buttons">
              <button className="doc-action-btn" onClick={() => insertTableSectionAt(pageKey, secIdx + 1)}>＋ Table</button>
              <button className="doc-action-btn secondary" onClick={() => insertSeparatorAt(pageKey, secIdx + 1)}>＋ Separator</button>
            </div>
          </div>
        </React.Fragment>
      );
    });
  };

  // FULLY EDITABLE FOOTER WITH TEXT & BTN CALLBACK EDITING
  const renderFooter = () => (
    <div className="truva-footer">
      <div className="footer-banner-container">
        <div className="footer-text-block">
          <h3
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => updateField('footerHeading', e.target.innerText)}
            style={{ outline: 'none' }}
          >
            {docData.footerHeading || "For property updates and more"}
          </h3>
          <button className="footer-btn" onClick={() => window.open(docData.qrLink, '_blank')}>
            <span
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => updateField('footerBtnText', e.target.innerText)}
              onClick={(e) => e.stopPropagation()} // Prevent triggering window.open link redirect while editing button label
              style={{ outline: 'none', display: 'inline-block' }}
            >
              {docData.footerBtnText || "Scan to Explore"}
            </span>
            <Icon name="arrowRight" size={11} style={{ marginLeft: '5px' }} />
          </button>
        </div>
        <div className="qr-code-box">
          <img 
            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(docData.qrLink)}`} 
            alt="QR Code" 
            className="qr-code-image"
          />
          <div className="qr-center-logo">
            <svg viewBox="0 0 24 24" fill="none">
              <polygon points="12,3 2,12 5,12 5,21 19,21 19,12 22,12" fill="#ff4e00" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="app-container">
      {/* ==================== LEFT EDITOR SIDEBAR ==================== */}
      <div className="editor-panel">
        <div className="editor-header">
          <h1>
            <Icon name="home" size={22} className="text-orange" />
            Truva Flyer Creator
          </h1>
          <p>Double-sided WYSIWYG document builder</p>
        </div>

        {/* Tab Selector */}
        <div style={{ padding: '12px 20px 0 20px' }}>
          <div className="tab-container">
            <button className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`} onClick={() => setActiveTab('content')}>
              Flyer Pages
            </button>
            <button className={`tab-btn ${activeTab === 'ocr' ? 'active' : ''}`} onClick={() => setActiveTab('ocr')}>
              Import Data
            </button>
            <button className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
              API Setup
            </button>
          </div>
        </div>

        <div className="editor-controls">
          {activeTab === 'content' && (
            <>
              {/* Document Configuration Mode */}
              <div className="control-section">
                <h2>Document Mode</h2>
                <div className="control-group">
                  <label>Flyer Configuration</label>
                  <select value={docData.documentMode} onChange={(e) => updateField('documentMode', e.target.value)}>
                    <option value="both">Double-Sided Flyer (Front & Back Pages)</option>
                    <option value="front">Front Page Only (Layout 1)</option>
                    <option value="back">Back Page Only (Layout 2)</option>
                  </select>
                </div>
                <div className="control-group" style={{ marginTop: '10px' }}>
                  <label>PDF Page Size Mode</label>
                  <select value={docData.exportSizeOption || 'custom'} onChange={(e) => updateField('exportSizeOption', e.target.value)}>
                    <option value="custom">Auto-fit Height (Custom PDF Page Size)</option>
                    <option value="a4">Strict A4 (Auto Scale-to-Fit)</option>
                  </select>
                </div>
              </div>

              {/* Document Header Text Fields */}
              <div className="control-section">
                <h2>Global Branding</h2>
                <div className="control-group">
                  <label>Logo Headline Text</label>
                  <input type="text" value={docData.logoText} onChange={(e) => updateField('logoText', e.target.value)} />
                </div>
                <div className="control-group">
                  <label>Flyer Main Heading (Front & Back)</label>
                  <input type="text" value={docData.title} onChange={(e) => updateField('title', e.target.value)} />
                </div>
                <div className="control-group">
                  <label>QR Code Target URL</label>
                  <input type="text" value={docData.qrLink} onChange={(e) => updateField('qrLink', e.target.value)} />
                </div>
              </div>

              {/* Page 2 specifics if active */}
              {(docData.documentMode === 'both' || docData.documentMode === 'back') && (
                <div className="control-section">
                  <h2>Back Page (Hero Cover)</h2>
                  <div className="control-group">
                    <label>Cover Subtitle Text</label>
                    <input 
                      type="text" 
                      value={docData.page2.subtitle} 
                      onChange={(e) => updatePage2Field('subtitle', e.target.value)} 
                    />
                  </div>
                  <div className="control-group">
                    <label>Hero Background Photo</label>
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'banner')} />
                  </div>
                </div>
              )}
            </>
          )}

          {/* SPREADSHEET TSV & NATIVE FILE UPLOADER & SCREENSHOT AI IMPORT TAB */}
          {activeTab === 'ocr' && (
            <>
              {/* SECTION 1: SPREADSHEET & FILE IMPORTER */}
              <div className="control-section" style={{ marginBottom: '15px' }}>
                <h2>Spreadsheet & CSV Importer</h2>
                <p style={{ fontSize: '11px', color: 'var(--text-editor-secondary)', marginBottom: '10px', lineHeight: '1.4' }}>
                  Paste raw data or upload a file. (No API key required, runs locally)
                </p>
                
                {/* File Upload Selector */}
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '500', marginBottom: '4px', color: 'var(--text-editor-secondary)' }}>
                    Upload CSV or Excel File (.csv, .xlsx, .xls)
                  </label>
                  <input 
                    type="file" 
                    accept=".csv, .xlsx, .xls"
                    onChange={handleExcelUpload}
                    style={{ 
                      width: '100%', 
                      fontSize: '11px', 
                      color: 'var(--text-editor-secondary)', 
                      backgroundColor: 'rgba(15, 23, 42, 0.4)', 
                      border: '1px solid var(--border-editor)', 
                      borderRadius: '4px',
                      padding: '4px 6px'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '8px 0', fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>
                  — OR PASTE TEXT —
                </div>

                <textarea 
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                  placeholder="Paste rows here (e.g. Unit Vastu Area Price...)"
                  style={{ 
                    width: '100%', 
                    height: '80px', 
                    backgroundColor: 'rgba(15, 23, 42, 0.6)', 
                    border: '1px solid var(--border-editor)', 
                    borderRadius: '6px', 
                    color: '#fff', 
                    padding: '8px', 
                    fontSize: '12px', 
                    fontFamily: 'monospace',
                    resize: 'vertical'
                  }}
                />
                <button 
                  className="btn" 
                  style={{ width: '100%', marginTop: '8px' }}
                  onClick={handleImportTextTable}
                >
                  <Icon name="plus" size={16} /> Import Text Table
                </button>
              </div>

              <div style={{ height: '1px', backgroundColor: 'var(--border-editor)', margin: '15px 0' }}></div>

              {/* SECTION 2: SCREENSHOT AI */}
              <div className="control-section">
                <h2>Screenshot AI Parser</h2>
                <p style={{ fontSize: '11px', color: 'var(--text-editor-secondary)', marginBottom: '10px', lineHeight: '1.4' }}>
                  Or upload/paste a screenshot of a table to extract it using Gemini. (Gemini API Key required)
                </p>

                <div 
                  className="screenshot-dropzone" 
                  onPaste={handleOcrPaste}
                  tabIndex={0}
                >
                  <Icon name="image" size={28} />
                  <span>Click here & paste screenshot (Cmd+V)</span>
                  <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)' }}>or browse file</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleOcrFileUpload}
                    style={{ position: 'absolute', opacity: 0, width: '100%', height: '100%', left: 0, top: 0, cursor: 'pointer', zIndex: 0 }}
                  />
                </div>

                {ocrImage && (
                  <div style={{ marginTop: '10px', position: 'relative' }}>
                    <img src={ocrImage} alt="OCR Source" className="screenshot-preview-thumb" />
                    <button 
                      className="btn btn-danger btn-small"
                      style={{ position: 'absolute', top: '5px', right: '5px', borderRadius: '50%', padding: '4px' }}
                      onClick={() => { setOcrImage(null); setOcrImageBase64(''); }}
                    >
                      ×
                    </button>
                  </div>
                )}

                <button 
                  className="btn btn-success" 
                  style={{ width: '100%', marginTop: '10px' }}
                  onClick={handleAnalyzeTable}
                  disabled={isLoading}
                >
                  <Icon name="sparkles" size={16} />
                  {isLoading ? 'Analyzing...' : 'Analyze Screenshot'}
                </button>

                {statusMessage && (
                  <div style={{ 
                    marginTop: '10px', 
                    padding: '8px 12px', 
                    borderRadius: '6px', 
                    backgroundColor: 'rgba(255,255,255,0.03)', 
                    border: '1px solid var(--border-editor)',
                    fontSize: '11px',
                    lineHeight: '1.4'
                  }}>
                    {statusMessage}
                  </div>
                )}
              </div>
            </>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div className="control-section">
              <h2>Settings & Keys</h2>
              <div className="control-group">
                <label>Gemini API Key</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input 
                    type="password" 
                    value={apiKey} 
                    onChange={(e) => setApiKey(e.target.value)} 
                    placeholder="Enter AI API Key"
                  />
                  <button className="btn btn-secondary" onClick={() => saveApiKey(apiKey)}>
                    Save
                  </button>
                </div>
                <p style={{ fontSize: '11px', color: 'var(--text-editor-secondary)', marginTop: '6px', lineHeight: '1.4' }}>
                  A Gemini API Key is required for the Screenshot-to-Table feature. Get one for free from Google AI Studio. It is saved only in your local browser storage.
                </p>
              </div>
            </div>
          )}
        </div>

        {isLoading && (
          <div style={{ padding: '10px 20px', background: 'rgba(99, 102, 241, 0.2)', borderTop: '1px solid var(--border-editor)', fontSize: '12px', textAlign: 'center' }}>
            Processing action... please wait.
          </div>
        )}
      </div>

      {/* ==================== RIGHT LIVE PREVIEW PANEL ==================== */}
      <div className="preview-panel">
        <div className="preview-header">
          <div className="preview-header-title" style={{ fontSize: '13px', color: '#cbd5e1', fontWeight: '500' }}>
            <span style={{ color: 'var(--truva-orange)', fontWeight: 'bold' }}>Double-Sided WYSIWYG Flyer:</span> Renders Page 1 and Page 2 vertically. Double-click to edit, hover for controls.
          </div>
          <div className="preview-actions">
            <button className="btn btn-secondary" onClick={() => window.print()}>
              <Icon name="print" size={15} /> Print/Save PDF
            </button>
            <button className="btn" onClick={exportPDF}>
              <Icon name="download" size={15} /> Download PDF (Instant)
            </button>
          </div>
        </div>

        <div className="preview-content">
          <div id="flyer-preview-page" className={isExporting ? 'export-mode' : ''}>
            
            {/* ================= PAGE 1: FRONT PAGE ================= */}
            {(docData.documentMode === 'front' || docData.documentMode === 'both') && (
              <div className="page-container">
                {/* Insertion point before the very first section */}
                <div className="section-insert-bar editor-only-ui">
                  <div className="section-insert-buttons">
                    <button className="doc-action-btn" onClick={() => insertTableSectionAt('page1', 0)}>＋ Table</button>
                    <button className="doc-action-btn secondary" onClick={() => insertSeparatorAt('page1', 0)}>＋ Separator</button>
                  </div>
                </div>

                <div className="page-content-wrapper">
                  <div className="truva-doc-header">
                    <Logo className="truva-logo-svg" />
                    <h2 
                      contentEditable 
                      suppressContentEditableWarning 
                      onBlur={(e) => updateField('title', e.target.innerText)}
                    >
                      {docData.title}
                    </h2>
                    <div className="truva-header-line"></div>
                  </div>

                  {renderPageSections(docData.page1.sections, 'page1')}
                  {renderFooter()}
                </div>
              </div>
            )}

            {/* PAGE BREAK (Rendered only in double-sided mode) */}
            {docData.documentMode === 'both' && (
              <>
                <div className="page-separator-label editor-only-ui">Back Page (Page 2)</div>
                <div className="page-break"></div>
              </>
            )}

            {/* ================= PAGE 2: BACK PAGE ================= */}
            {(docData.documentMode === 'back' || docData.documentMode === 'both') && (
              <div className="page-container">
                {/* Insertion point before the very first section on Page 2 */}
                <div className="section-insert-bar editor-only-ui">
                  <div className="section-insert-buttons">
                    <button className="doc-action-btn" onClick={() => insertTableSectionAt('page2', 0)}>＋ Table</button>
                    <button className="doc-action-btn secondary" onClick={() => insertSeparatorAt('page2', 0)}>＋ Separator</button>
                  </div>
                </div>

                <div className="page-content-wrapper">
                  <div 
                    className="truva-doc-header-banner"
                    style={{ backgroundImage: `url(${docData.page2.bannerImage})` }}
                  >
                    <div className="banner-gradient-overlay"></div>
                    <div className="banner-logo">
                      <Logo className="truva-logo-svg banner-logo-img" />
                    </div>
                    <div className="banner-titles">
                      <p 
                        className="subtitle-top"
                        contentEditable 
                        suppressContentEditableWarning 
                        onBlur={(e) => updateField('title', e.target.innerText)}
                      >
                        {docData.title}
                      </p>
                      <h2 
                        contentEditable 
                        suppressContentEditableWarning 
                        onBlur={(e) => updatePage2Field('subtitle', e.target.innerText)}
                      >
                        {docData.page2.subtitle}
                      </h2>
                    </div>
                  </div>

                  {renderPageSections(docData.page2.sections, 'page2')}
                  {renderFooter()}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* ==================== API KEY POPUP MODAL ==================== */}
      {showApiKeyModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <div className="modal-header">
              <h3>
                <Icon name="key" className="text-orange" size={20} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Gemini API Key Required
              </h3>
              <button className="modal-close-btn" onClick={() => setShowApiKeyModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: '13px', lineHeight: '1.5', color: 'var(--text-editor-secondary)' }}>
                To use the automated Screenshot-to-Table AI parser, you need to input a Google Gemini API Key.
              </p>
              <p style={{ fontSize: '12px', lineHeight: '1.4', color: 'var(--text-editor-secondary)' }}>
                Your key will be saved locally in your own browser's localStorage and is sent directly to Google's Generative AI endpoint. It is never uploaded to any other server.
              </p>
              <div className="control-group">
                <label>API Key</label>
                <input 
                  type="password" 
                  value={apiKey} 
                  onChange={(e) => setApiKey(e.target.value)} 
                  placeholder="AIzaSy..." 
                  style={{ width: '100%' }}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowApiKeyModal(false)}>Cancel</button>
              <button className="btn" onClick={() => saveApiKey(apiKey)}>Save API Key</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Render React App
const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<App />);
