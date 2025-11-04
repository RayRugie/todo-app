export type Theme = {
	bg: string;
	bgImage: string;
	cardBg: string;
	inputBg: string;
	text: string;
	textSecondary: string;
	completedText: string;
	border: string;
	checkboxBorder: string;
	checkboxChecked: string;
	filterActive: string;
	filterInactive: string;
	shadow: string;
};

export const lightTheme: Theme = {
	bg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
	bgImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
	cardBg: "#ffffff",
	inputBg: "#f8f9fa",
	text: "#2d3748",
	textSecondary: "#718096",
	completedText: "#a0aec0",
	border: "#e2e8f0",
	checkboxBorder: "#cbd5e0",
	checkboxChecked: "#667eea",
	filterActive: "#667eea",
	filterInactive: "#a0aec0",
	shadow: "rgba(0, 0, 0, 0.1)"
};

export const darkTheme: Theme = {
	bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
	bgImage: "https://i.pinimg.com/1200x/dd/fd/3f/ddfd3fe2f888c94292bf9229344613d5.jpg",
	cardBg: "#2d3748",
	inputBg: "#1a202c",
	text: "#e2e8f0",
	textSecondary: "#a0aec0",
	completedText: "#4a5568",
	border: "#4a5568",
	checkboxBorder: "#718096",
	checkboxChecked: "#667eea",
	filterActive: "#667eea",
	filterInactive: "#718096",
	shadow: "rgba(0, 0, 0, 0.3)"
};


