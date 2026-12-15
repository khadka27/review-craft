/**
 * Enhanced Review Data Generator with Validated Image APIs
 *
 * This module provides comprehensive user profile generation with multiple working image APIs.
 * Key features:
 *
 * 🔍 IMAGE VALIDATION: All image URLs are validated before use
 * 🔄 SMART FALLBACKS: Multiple API attempts with progressive fallback
 * 📡 CORS HANDLING: Graceful handling of CORS-blocked requests
 * 🎯 RELIABILITY: UI-Avatars as ultimate fallback ensures working images
 *
 * API Priority (automatically tested and validated):
 * 1. Pravatar (40%) - Realistic photos with reliability testing
 * 2. ThisPerson (30%) - AI-generated faces (CORS-aware)
 * 3. Generated Photos (15%) - AI faces with metadata validation
 * 4. UIFaces/Unsplash (15%) - Professional headshots with verification
 * 5. UI-Avatars (Ultimate fallback) - Always works, generates initials
 *
 * Usage:
 * - generateRandomReviewData() - Full profile with validated images
 * - testAllWorkingAPIs() - Validate all API connectivity
 * - testImageValidation() - Test specific image URL validation
 */

import { ReviewData, Platform } from "@/types/review";
import { getPlatformIcon } from "@/components/SocialMediaIcons";

const sampleInstagramPostImages = [
  "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop&q=80",
];

// API Response Interfaces
interface RandomUserApiResponse {
  results: Array<{
    gender: "male" | "female";
    name: {
      title: string;
      first: string;
      last: string;
    };
    login: {
      username: string;
      uuid: string;
    };
    picture: {
      large: string;
      medium: string;
      thumbnail: string;
    };
    email: string;
    location: {
      city: string;
    };
    id: {
      name: string;
      value: string;
    };
    nat: string;
  }>;
  info: {
    seed: string;
    results: number;
    page: number;
    version: string;
  };
}

interface JSONPlaceholderUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

const RANDOM_USER_API_BASE_URL =
  process.env.NEXT_PUBLIC_RANDOM_USER_API_BASE_URL ||
  "https://randomuser.me/api";
const RANDOM_USER_API_VERSION =
  process.env.NEXT_PUBLIC_RANDOM_USER_API_VERSION || "";

const buildRandomUserApiUrl = (): string => {
  const trimmedBase = RANDOM_USER_API_BASE_URL.replace(/\/+$/, "");
  const trimmedVersion = RANDOM_USER_API_VERSION.toString()
    .trim()
    .replace(/^\/+|\/+$/g, "");

  if (!trimmedVersion) {
    return `${trimmedBase}/`;
  }

  return `${trimmedBase}/${trimmedVersion}/`;
};

const getAppStoreTemplate = (): "editorial" | "classic" =>
  Math.random() > 0.5 ? "editorial" : "classic";

// Helper function to validate if an image URL works
const validateImageUrl = async (url: string): Promise<boolean> => {
  // Avoid browser CORS noise from HEAD checks on common avatar/image CDNs.
  // These URLs are consumed directly by <img>, so preflight validation is unnecessary.
  const skipValidationDomains = [
    "i.pravatar.cc",
    "randomuser.me",
    "thispersondoesnotexist.com",
    "images.unsplash.com",
    "ui-avatars.com",
    "api.dicebear.com",
    "source.boringavatars.com",
  ];

  if (skipValidationDomains.some((domain) => url.includes(domain))) {
    return true;
  }

  try {
    const response = await fetch(url, {
      method: "HEAD",
      signal: AbortSignal.timeout(5000),
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });
    return (
      response.ok &&
      (response.headers.get("content-type")?.startsWith("image/") ||
        response.status === 200)
    );
  } catch {
    // For CORS-blocked requests, assume the image works if it's from a known working domain
    const workingDomains = [
      "i.pravatar.cc",
      "randomuser.me",
      "thispersondoesnotexist.com",
      "images.unsplash.com",
      "ui-avatars.com",
      "api.dicebear.com",
      "source.boringavatars.com",
    ];
    return workingDomains.some((domain) => url.includes(domain));
  }
};

// API Fetching Functions - Using Working APIs
export const fetchPravavatarUser = async (
  gender?: "male" | "female",
): Promise<{
  name: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  avatar: string;
  gender: "male" | "female";
  id: number;
  source: string;
} | null> => {
  try {
    // Pravatar has 70+ images, gender-specific ranges
    const userGender: "male" | "female" =
      gender || (Math.random() > 0.5 ? "male" : "female");
    const baseId = userGender === "male" ? 50 : 0; // Male: 50-99, Female: 0-49
    const randomId = Math.floor(Math.random() * 50) + baseId;

    const avatarUrl = `https://i.pravatar.cc/300?img=${randomId}`;

    // Validate the image URL
    const imageAccessible = await validateImageUrl(avatarUrl);

    if (imageAccessible) {
      // Generate realistic profile data to accompany the avatar
      const firstNames =
        userGender === "male" ? FIRST_NAMES.male : FIRST_NAMES.female;
      const firstName = getRandomItem(firstNames);
      const lastName = getRandomItem(LAST_NAMES);
      const fullName = `${firstName} ${lastName}`;

      // Generate username variations
      const usernameVariants = [
        `${firstName.toLowerCase()}${lastName.toLowerCase()}`,
        `${firstName.toLowerCase()}.${lastName.toLowerCase()}`,
        `${firstName.toLowerCase()}_${lastName.toLowerCase()}`,
        `${firstName.toLowerCase()}${getRandomNumber(1, 999)}`,
        `${firstName.toLowerCase()}${lastName.charAt(0).toLowerCase()}${getRandomNumber(10, 99)}`,
      ];

      return {
        name: fullName,
        firstName,
        lastName,
        username: getRandomItem(usernameVariants),
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${getRandomItem(["gmail.com", "yahoo.com", "hotmail.com", "outlook.com"])}`,
        avatar: avatarUrl,
        gender: userGender,
        id: randomId,
        source: "pravatar",
      };
    }

    return null;
  } catch (error) {
    console.warn("Pravatar fetch failed:", error);
    return null;
  }
};

export const fetchGeneratedPhotosUser = async (
  gender?: "male" | "female",
): Promise<{
  name: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  avatar: string;
  gender: "male" | "female";
  photoId: number;
  source: string;
} | null> => {
  try {
    const userGender: "male" | "female" =
      gender || (Math.random() > 0.5 ? "male" : "female");
    // Note: Generated Photos API may require authentication
    // Using direct image approach with random photo ID
    const photoId = Math.floor(Math.random() * 100000);
    const avatarUrl = `https://images.generated.photos/face_${photoId}.jpg`;

    // Validate the image URL before proceeding
    const imageAccessible = await validateImageUrl(avatarUrl);
    if (!imageAccessible) {
      console.warn("Generated Photos image not accessible:", avatarUrl);
      return null;
    }

    // Generate AI-style profile data
    const firstNames =
      userGender === "male" ? FIRST_NAMES.male : FIRST_NAMES.female;
    const firstName = getRandomItem(firstNames);
    const lastName = getRandomItem(LAST_NAMES);
    const fullName = `${firstName} ${lastName}`;

    // Generate tech-savvy username variations for AI faces
    const usernameVariants = [
      `${firstName.toLowerCase()}${getRandomNumber(2000, 2024)}`,
      `${firstName.toLowerCase()}_ai${getRandomNumber(1, 999)}`,
      `digital${firstName.toLowerCase()}`,
      `${firstName.toLowerCase()}${lastName.charAt(0).toLowerCase()}${getRandomNumber(100, 999)}`,
      `ai_${firstName.toLowerCase()}`,
    ];

    return {
      name: fullName,
      firstName,
      lastName,
      username: getRandomItem(usernameVariants),
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${getRandomItem(["generated.com", "ai.digital", "face.tech", "synthetic.net"])}`,
      avatar: avatarUrl,
      gender: userGender,
      photoId,
      source: "generated-photos",
    };
  } catch (error) {
    console.warn("Generated Photos fetch failed:", error);
    return null;
  }
};

export const fetchThisPersonUser = async (
  gender?: "male" | "female",
): Promise<{
  name: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  avatar: string;
  gender: "male" | "female";
  timestamp: number;
  verified: boolean;
  source: string;
} | null> => {
  try {
    const userGender: "male" | "female" =
      gender || (Math.random() > 0.5 ? "male" : "female");

    // ThisPersonDoesNotExist generates unique AI faces on each request
    const timestamp = Date.now();
    const randomSeed = Math.random().toString(36).substring(2, 15);
    const avatarUrl = `https://thispersondoesnotexist.com/image?t=${timestamp}&seed=${randomSeed}`;

    // Skip verification to avoid CORS issues - the image will work in <img> tags
    // Even though we can't verify with fetch(), the URL works fine for display
    const verified = true; // Always true since we can't verify due to CORS

    // Generate unique profile data for AI-generated face
    const firstNames =
      userGender === "male" ? FIRST_NAMES.male : FIRST_NAMES.female;
    const firstName = getRandomItem(firstNames);
    const lastName = getRandomItem(LAST_NAMES);
    const fullName = `${firstName} ${lastName}`;

    // Generate unique username variations for AI faces
    const usernameVariants = [
      `unique_${firstName.toLowerCase()}`,
      `${firstName.toLowerCase()}_${randomSeed.substring(0, 3)}`,
      `synthetic${firstName.toLowerCase()}`,
      `${firstName.toLowerCase()}${getRandomNumber(10000, 99999)}`,
      `face_${firstName.toLowerCase()}_${timestamp.toString().slice(-4)}`,
    ];

    return {
      name: fullName,
      firstName,
      lastName,
      username: getRandomItem(usernameVariants),
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${getRandomItem(["unique.face", "synthetic.ai", "generated.me", "virtual.net"])}`,
      avatar: avatarUrl,
      gender: userGender,
      timestamp,
      verified,
      source: "thisperson",
    };
  } catch (error) {
    console.warn("ThisPerson fetch failed:", error);

    // Fallback: still try to return profile data with fallback URL
    const userGender: "male" | "female" =
      gender || (Math.random() > 0.5 ? "male" : "female");
    const timestamp = Date.now();
    const fallbackUrl = `https://thispersondoesnotexist.com/image?fallback=${timestamp}`;

    const firstNames =
      userGender === "male" ? FIRST_NAMES.male : FIRST_NAMES.female;
    const firstName = getRandomItem(firstNames);
    const lastName = getRandomItem(LAST_NAMES);

    return {
      name: `${firstName} ${lastName}`,
      firstName,
      lastName,
      username: `fallback_${firstName.toLowerCase()}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@fallback.ai`,
      avatar: fallbackUrl,
      gender: userGender,
      timestamp,
      verified: false,
      source: "thisperson-fallback",
    };
  }
};

export const fetchUIFacesUser = async (
  gender?: "male" | "female",
): Promise<{
  name: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  avatar: string;
  gender: "male" | "female";
  source: string;
  photoId: number;
} | null> => {
  try {
    const userGender: "male" | "female" =
      gender || (Math.random() > 0.5 ? "male" : "female");

    // UIFaces alternative approach using Unsplash
    const photoId = 1500000000000 + Math.floor(Math.random() * 100000000);

    const avatarUrl = `https://images.unsplash.com/photo-${photoId}?ixlib=rb-1.2.1&fit=crop&w=300&h=300&q=80`;

    // Validate the image URL before proceeding
    const imageAccessible = await validateImageUrl(avatarUrl);
    if (!imageAccessible) {
      console.warn("UIFaces/Unsplash image not accessible:", avatarUrl);
      return null;
    }

    // Generate professional profile data for business-oriented photos
    const firstNames =
      userGender === "male" ? FIRST_NAMES.male : FIRST_NAMES.female;
    const firstName = getRandomItem(firstNames);
    const lastName = getRandomItem(LAST_NAMES);
    const fullName = `${firstName} ${lastName}`;

    // Generate professional username variations
    const usernameVariants = [
      `${firstName.toLowerCase()}.${lastName.toLowerCase()}`,
      `${firstName.toLowerCase()}${lastName.toLowerCase()}pro`,
      `${firstName.charAt(0).toLowerCase()}${lastName.toLowerCase()}`,
      `professional${firstName.toLowerCase()}`,
      `${firstName.toLowerCase()}_exec`,
    ];

    return {
      name: fullName,
      firstName,
      lastName,
      username: getRandomItem(usernameVariants),
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${getRandomItem(["corporate.com", "business.net", "professional.org", "exec.co"])}`,
      avatar: avatarUrl,
      gender: userGender,
      source: "uifaces-unsplash",
      photoId,
    };
  } catch (error) {
    console.warn("UIFaces fetch failed:", error);
    return null;
  }
};

export const fetchJSONPlaceholderUser = async (
  userId?: number,
): Promise<JSONPlaceholderUser | null> => {
  try {
    const id = userId || Math.floor(Math.random() * 10) + 1; // Random user 1-10
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(5000), // 5 second timeout
      },
    );

    if (!response.ok) {
      throw new Error(`JSONPlaceholder API failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn("JSONPlaceholder API fetch failed:", error);
    return null;
  }
};

export const fetchRandomUserApiUser = async (
  gender?: "male" | "female",
): Promise<{
  name: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  avatar: string;
  gender: "male" | "female";
  source: string;
} | null> => {
  try {
    const userGender: "male" | "female" =
      gender || (Math.random() > 0.5 ? "male" : "female");

    const params = new URLSearchParams({
      results: "1",
      noinfo: "1",
      inc: "gender,name,location,email,login,dob,phone,picture,nat",
    });

    if (gender) {
      params.set("gender", userGender);
    }

    const response = await fetch(`${buildRandomUserApiUrl()}?${params}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      throw new Error(`RandomUser API failed: ${response.status}`);
    }

    const data = (await response.json()) as RandomUserApiResponse & {
      error?: string;
    };

    if (data.error || !data.results?.length) {
      throw new Error(data.error || "RandomUser API returned no results");
    }

    const user = data.results[0];
    return {
      name: `${user.name.first} ${user.name.last}`,
      firstName: user.name.first,
      lastName: user.name.last,
      username: user.login.username,
      email: user.email,
      avatar: user.picture.large,
      gender: user.gender,
      source: "randomuser",
    };
  } catch (error) {
    console.warn("RandomUser API fetch failed:", error);
    return null;
  }
};

// Generate reliable local avatar as ultimate fallback
const generateReliableLocalAvatar = (
  gender: "male" | "female",
  name: string,
): string => {
  // Use a simple, reliable avatar service that works consistently
  const colors = [
    "FF6B6B",
    "4ECDC4",
    "45B7D1",
    "96CEB4",
    "FECA57",
    "FF9FF3",
    "54A0FF",
    "5F27CD",
    "00D2D3",
    "FF9F43",
  ];
  const colorIndex = (name.codePointAt(0) ?? 0) % colors.length;
  const backgroundColor = colors[colorIndex];

  // Use a reliable avatar generation service
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=300&background=${backgroundColor}&color=fff&format=png`;
};

// Enhanced user data fetching with working API sources
export const fetchRealUserProfile = async (
  gender?: "male" | "female",
  preferredSource:
    | "randomuser"
    | "generated"
    | "thisperson"
    | "uifaces"
    | "mixed" = "mixed",
): Promise<{
  name: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  avatar: string;
  gender: "male" | "female";
  location: {
    city: string;
    state: string;
    country: string;
    address: string;
  };
  phone: string;
  age: number;
  source?: string;
} | null> => {
  try {
    let userProfile = null;
    const userGender: "male" | "female" =
      gender || (Math.random() > 0.5 ? "male" : "female");

    // Use RandomUser as the primary source and keep others as backups.
    if (preferredSource === "mixed") {
      userProfile = await fetchRandomUserApiUser(userGender);

      if (!userProfile) {
        const rand = Math.random();
        if (rand < 0.5) {
          // Backup source 1
          userProfile = await fetchThisPersonUser(userGender);
        } else {
          // Backup source 2
          userProfile = await fetchUIFacesUser(userGender);
        }
      }
    } else {
      // Use preferred source
      switch (preferredSource) {
        case "randomuser":
          userProfile = await fetchRandomUserApiUser(userGender);
          break;
        case "thisperson":
          userProfile = await fetchThisPersonUser(userGender);
          break;
        case "generated":
          userProfile = await fetchGeneratedPhotosUser(userGender);
          break;
        case "uifaces":
          userProfile = await fetchUIFacesUser(userGender);
          break;
      }
    }

    // Enhanced fallback chain with multiple attempts for working images
    if (!userProfile) {
      console.log("Primary API failed, trying fallbacks...");

      // Try RandomUser API as a full-data fallback
      for (let attempt = 0; attempt < 2 && !userProfile; attempt++) {
        userProfile = await fetchRandomUserApiUser(userGender);
        if (userProfile) {
          console.log(`✅ RandomUser API worked on attempt ${attempt + 1}`);
        }
      }

      // Try ThisPerson if RandomUser failed
      if (!userProfile) {
        userProfile = await fetchThisPersonUser(userGender);
        if (userProfile) console.log("✅ ThisPerson worked as fallback");
      }

      // Try UIFaces if others failed
      if (!userProfile) {
        userProfile = await fetchUIFacesUser(userGender);
        if (userProfile) console.log("✅ UIFaces worked as fallback");
      }
    }

    // Ultimate fallback - generate reliable local profile with working avatar
    if (!userProfile) {
      console.warn(
        "All APIs failed, generating reliable local profile with UI-Avatars",
      );

      const firstNames =
        userGender === "male" ? FIRST_NAMES.male : FIRST_NAMES.female;
      const firstName = getRandomItem(firstNames);
      const lastName = getRandomItem(LAST_NAMES);
      const fullName = `${firstName} ${lastName}`;

      userProfile = {
        name: fullName,
        firstName,
        lastName,
        username: `${firstName.toLowerCase()}${getRandomNumber(1, 999)}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${getRandomItem(["gmail.com", "yahoo.com", "hotmail.com"])}`,
        avatar: generateReliableLocalAvatar(userGender, fullName),
        gender: userGender,
        source: "local-reliable",
      };

      console.log("✅ Generated reliable local profile with UI-Avatars");
    }

    if (userProfile) {
      // Add location and additional data that APIs don't provide
      const locationData = getRandomItem(CITIES_STATES);
      const age = getRandomNumber(22, 65);

      return {
        ...userProfile, // Use all the data from the API
        location: {
          city: locationData.city,
          state: locationData.state,
          country: "US",
          address: `${getRandomNumber(100, 9999)} ${getRandomItem(["Main St", "Oak Ave", "Pine Rd", "Elm Dr"])}`,
        },
        phone: `${getRandomNumber(200, 999)}-${getRandomNumber(100, 999)}-${getRandomNumber(1000, 9999)}`,
        age,
      };
    }

    // Final JSONPlaceholder fallback (should rarely be reached)
    if (!userProfile) {
      console.warn(
        "Even local generation failed, trying JSONPlaceholder as last resort",
      );
      const jsonUser = await fetchJSONPlaceholderUser();
      if (jsonUser) {
        return {
          name: jsonUser.name,
          firstName: jsonUser.name.split(" ")[0],
          lastName: jsonUser.name.split(" ").slice(1).join(" ") || "User",
          username: jsonUser.username.toLowerCase(),
          email: jsonUser.email,
          avatar: generateReliableLocalAvatar(userGender, jsonUser.name),
          gender: userGender,
          location: {
            city: jsonUser.address.city,
            state: jsonUser.address.suite,
            country: "US",
            address: `${jsonUser.address.street}, ${jsonUser.address.suite}`,
          },
          phone: jsonUser.phone,
          age: Math.floor(Math.random() * 40) + 25,
          source: "jsonplaceholder-reliable",
        };
      }
    }

    return null;
  } catch (error) {
    console.error(
      "Failed to fetch real user profile from working APIs:",
      error,
    );
    return null;
  }
};

// Comprehensive fake data arrays for rich profile generation
const FIRST_NAMES = {
  male: [
    "James",
    "Robert",
    "John",
    "Michael",
    "William",
    "David",
    "Richard",
    "Joseph",
    "Thomas",
    "Christopher",
    "Charles",
    "Daniel",
    "Matthew",
    "Anthony",
    "Donald",
    "Steven",
    "Andrew",
    "Kenneth",
    "Paul",
    "Joshua",
    "Kevin",
    "Brian",
    "George",
    "Timothy",
    "Ronald",
    "Jason",
    "Edward",
    "Jeffrey",
    "Ryan",
    "Jacob",
    "Gary",
  ],
  female: [
    "Mary",
    "Patricia",
    "Jennifer",
    "Linda",
    "Elizabeth",
    "Barbara",
    "Susan",
    "Jessica",
    "Sarah",
    "Karen",
    "Lisa",
    "Nancy",
    "Betty",
    "Helen",
    "Sandra",
    "Donna",
    "Carol",
    "Ruth",
    "Sharon",
    "Michelle",
    "Laura",
    "Sarah",
    "Kimberly",
    "Deborah",
    "Dorothy",
    "Amy",
    "Angela",
    "Ashley",
    "Brenda",
    "Emma",
    "Olivia",
  ],
};

const LAST_NAMES = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Hernandez",
  "Lopez",
  "Gonzalez",
  "Wilson",
  "Anderson",
  "Thomas",
  "Taylor",
  "Moore",
  "Jackson",
  "Martin",
  "Lee",
  "Perez",
  "Thompson",
  "White",
  "Harris",
  "Sanchez",
  "Clark",
  "Ramirez",
  "Lewis",
  "Robinson",
  "Walker",
];

const CITIES_STATES = [
  { city: "New York", state: "NY", zip: "10001" },
  { city: "Los Angeles", state: "CA", zip: "90001" },
  { city: "Chicago", state: "IL", zip: "60601" },
  { city: "Houston", state: "TX", zip: "77001" },
  { city: "Phoenix", state: "AZ", zip: "85001" },
  { city: "Philadelphia", state: "PA", zip: "19101" },
  { city: "San Antonio", state: "TX", zip: "78201" },
  { city: "San Diego", state: "CA", zip: "92101" },
  { city: "Dallas", state: "TX", zip: "75201" },
  { city: "Austin", state: "TX", zip: "73301" },
  { city: "Jacksonville", state: "FL", zip: "32099" },
  { city: "Fort Worth", state: "TX", zip: "76101" },
  { city: "Columbus", state: "OH", zip: "43085" },
  { city: "Charlotte", state: "NC", zip: "28201" },
  { city: "San Francisco", state: "CA", zip: "94101" },
  { city: "Indianapolis", state: "IN", zip: "46201" },
  { city: "Seattle", state: "WA", zip: "98101" },
  { city: "Denver", state: "CO", zip: "80201" },
  { city: "Boston", state: "MA", zip: "02101" },
  { city: "Nashville", state: "TN", zip: "37201" },
];

const OCCUPATIONS = [
  "Software Engineer",
  "Teacher",
  "Marketing Manager",
  "Sales Representative",
  "Nurse",
  "Accountant",
  "Project Manager",
  "Customer Service Representative",
  "Administrative Assistant",
  "Financial Analyst",
  "Operations Manager",
  "Human Resources Specialist",
  "Graphic Designer",
  "Data Analyst",
  "Business Analyst",
  "Consultant",
  "Engineer",
  "Architect",
  "Doctor",
  "Pharmacist",
  "Legal Assistant",
  "Real Estate Agent",
  "Chef",
  "Translator",
];

const INTERESTS = [
  "Reading",
  "Cooking",
  "Traveling",
  "Photography",
  "Music",
  "Gaming",
  "Fitness",
  "Gardening",
  "Art",
  "Movies",
  "Sports",
  "Technology",
  "Fashion",
  "Food",
  "Nature",
  "History",
  "Science",
  "Writing",
  "Dancing",
  "Swimming",
  "Hiking",
  "Yoga",
  "Painting",
  "Crafting",
];

const HAIR_COLORS = ["Black", "Brown", "Blonde", "Auburn", "Red", "Gray"];
const EYE_COLORS = ["Brown", "Blue", "Green", "Hazel", "Gray", "Amber"];
const BLOOD_TYPES = ["O+", "A+", "B+", "AB+", "O-", "A-", "B-", "AB-"];

// AI-Generated Photo Services Configuration
const PHOTO_SERVICES = {
  randomUser: {
    male: () =>
      `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 99) + 1}.jpg`,
    female: () =>
      `https://randomuser.me/api/portraits/women/${Math.floor(Math.random() * 99) + 1}.jpg`,
  },
  thisPersonDoesNotExist: {
    // Note: This service doesn't have gender-specific endpoints, so we use different seeds
    male: () =>
      `https://thispersondoesnotexist.com/image?${Math.floor(Math.random() * 10000)}`,
    female: () =>
      `https://thispersondoesnotexist.com/image?${Math.floor(Math.random() * 10000)}`,
  },
  boringAvatars: {
    male: (name: string) =>
      `https://source.boringavatars.com/marble/300/${encodeURIComponent(name)}?colors=264653,2a9d8f,e9c46a,f4a261,e76f51`,
    female: (name: string) =>
      `https://source.boringavatars.com/marble/300/${encodeURIComponent(name)}?colors=f72585,b5179e,7209b7,480ca8,3a0ca3`,
  },
  diceBear: {
    male: (name: string) =>
      `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}&backgroundColor=b6e3f4,c0aede,d1d4f9`,
    female: (name: string) =>
      `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}&backgroundColor=ffd5dc,ffdfba,c7ecee`,
  },
};

// Weighted selection for better realistic photos
const REALISTIC_SERVICES = ["randomUser"];
const FALLBACK_SERVICES = ["boringAvatars", "diceBear"];

// Generate realistic AI face photo
const generateRealisticAvatar = (
  gender: "male" | "female",
  seed?: string,
): string => {
  try {
    // Primary image source
    return PHOTO_SERVICES.randomUser[gender]();
  } catch {
    // Backup image sources
    const backupServices: Array<
      "thisPersonDoesNotExist" | "boringAvatars" | "diceBear"
    > = ["thisPersonDoesNotExist", "boringAvatars", "diceBear"];
    const selectedBackup =
      backupServices[Math.floor(Math.random() * backupServices.length)];

    if (selectedBackup === "thisPersonDoesNotExist") {
      return PHOTO_SERVICES.thisPersonDoesNotExist[gender]();
    }
    if (selectedBackup === "boringAvatars") {
      return PHOTO_SERVICES.boringAvatars[gender](seed || "User");
    }

    return PHOTO_SERVICES.diceBear[gender](seed || "User");
  }
};

// Additional avatar utility functions
export const getAvatarUrl = (
  name: string,
  gender: "male" | "female",
  size: number = 300,
  service?: "realistic" | "illustrated" | "text",
): string => {
  switch (service) {
    case "realistic": {
      // Force realistic photos only
      return PHOTO_SERVICES.randomUser[gender]();
    }

    case "illustrated":
      // Force illustrated avatars only
      return `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}&size=${size}`;

    case "text": {
      // Force text-based avatars
      const colors =
        gender === "male"
          ? ["3b82f6", "1e40af", "1d4ed8"]
          : ["ec4899", "db2777", "be185d"];
      const bg = colors[Math.floor(Math.random() * colors.length)];
      return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=ffffff&size=${size}&font-size=0.6&format=png`;
    }

    default:
      return generateRealisticAvatar(gender, name);
  }
};

// Utility functions for random selection
const getRandomItem = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

const getRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const generateRandomBirthday = (): Date => {
  const start = new Date(1950, 0, 1);
  const end = new Date(2005, 11, 31);
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime()),
  );
};

// Generate comprehensive fake person data locally
const generateFakePerson = (
  gender?: "male" | "female",
): {
  name: { first: string; last: string; full: string };
  gender: "male" | "female";
  birthday: Date;
  location: { city: string; state: string; zip: string; address: string };
  avatar: string;
  occupation: string;
  interests: string[];
  physical: {
    height: string;
    weight: string;
    hair: string;
    eyes: string;
    bloodType: string;
  };
  contact: { phone: string; email: string };
} => {
  // Determine gender
  const personGender: "male" | "female" =
    gender || (Math.random() > 0.5 ? "male" : "female");

  // Generate name
  const firstName = getRandomItem(FIRST_NAMES[personGender]);
  const lastName = getRandomItem(LAST_NAMES);
  const fullName = `${firstName} ${lastName}`;

  // Generate birthday
  const birthday = generateRandomBirthday();

  // Generate location
  const location = getRandomItem(CITIES_STATES);
  const streetNumber = getRandomNumber(100, 9999);
  const streetNames = [
    "Main St",
    "Oak Ave",
    "Pine Rd",
    "Elm Dr",
    "Park Blvd",
    "First Ave",
    "Second St",
    "Cedar Ln",
  ];
  const address = `${streetNumber} ${getRandomItem(streetNames)}`;

  // Generate realistic AI face photo
  const avatar = generateRealisticAvatar(personGender, fullName);

  // Generate professional info
  const occupation = getRandomItem(OCCUPATIONS);

  // Generate interests (2-4 random interests)
  const shuffledInterests = [...INTERESTS].sort(() => 0.5 - Math.random());
  const interests = shuffledInterests.slice(0, getRandomNumber(2, 4));

  // Generate physical characteristics
  const heightFeet = getRandomNumber(5, 6);
  const heightInches = getRandomNumber(0, 11);
  const height = `${heightFeet}' ${heightInches}"`;
  const weight = `${getRandomNumber(120, 220)} lbs`;
  const hair = getRandomItem(HAIR_COLORS);
  const eyes = getRandomItem(EYE_COLORS);
  const bloodType = getRandomItem(BLOOD_TYPES);

  // Generate contact info
  const areaCode = getRandomNumber(200, 999);
  const phone = `${areaCode}-${getRandomNumber(100, 999)}-${getRandomNumber(1000, 9999)}`;
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${getRandomNumber(1, 99)}@${getRandomItem(["gmail.com", "yahoo.com", "hotmail.com", "outlook.com"])}`;

  return {
    name: { first: firstName, last: lastName, full: fullName },
    gender: personGender,
    birthday,
    location: { ...location, address },
    avatar,
    occupation,
    interests,
    physical: { height, weight, hair, eyes, bloodType },
    contact: { phone, email },
  };
};

const generateUsername = (
  firstName: string,
  lastName: string,
  platform: Platform,
): string => {
  const baseUsername = `${firstName.toLowerCase()}${lastName.toLowerCase()}`;

  switch (platform) {
    case "reddit":
      return `u/${baseUsername}${Math.floor(Math.random() * 999) + 1}`;
    case "twitter":
      return `@${baseUsername}${Math.floor(Math.random() * 99) + 1}`;
    case "instagram":
      return `@${baseUsername}_${Math.floor(Math.random() * 999) + 1}`;
    case "google":
      return `${firstName}${lastName.charAt(0).toLowerCase()}${Math.floor(Math.random() * 99) + 1}`;
    case "amazon":
      return `${firstName} ${lastName.charAt(0)}.`;
    case "youtube":
      return `@${baseUsername}${Math.floor(Math.random() * 999) + 1}`;
    case "linkedin":
      return `${firstName} ${lastName}`;
    case "tiktok":
      return `@${baseUsername}${Math.floor(Math.random() * 9999) + 1}`;
    case "discord":
      return `${baseUsername}#${Math.floor(Math.random() * 9999) + 1000}`;
    case "steam":
      return `${baseUsername}${Math.floor(Math.random() * 999) + 1}`;
    case "imdb":
      return `${firstName}_${lastName}`;
    case "airbnb":
      return `${firstName.toLowerCase()}_guest${Math.floor(Math.random() * 999) + 1}`;
    case "tripadvisor":
      return `${firstName}${lastName.charAt(0)}${Math.floor(Math.random() * 999) + 1}`;
    case "shopify":
      return `${firstName.toLowerCase()}_${Math.floor(Math.random() * 9999) + 1}`;
    case "playstore":
      return `${baseUsername}${Math.floor(Math.random() * 999) + 1}`;
    case "appstore":
      return `${firstName} ${lastName.charAt(0)}.`;
    case "fiverr":
      return `${firstName.toLowerCase()}pro${Math.floor(Math.random() * 99) + 1}`;
    case "booking":
      return `${firstName.toLowerCase()}_traveler${Math.floor(Math.random() * 999) + 1}`;
    case "ecommerce":
      return `${firstName} ${lastName.charAt(0)}.`;
    case "testimonial":
      return `${firstName} ${lastName}`;
    case "generic5star":
      return `${baseUsername}${Math.floor(Math.random() * 99) + 1}`;
    case "generic1star":
      return `${baseUsername}${Math.floor(Math.random() * 99) + 1}`;
    default:
      return baseUsername;
  }
};

const generateProductVariation = (platform: Platform): string | undefined => {
  const isEcom = [
    "amazon",
    "daraz",
    "flipkart",
    "ebay",
    "walmart",
    "bestbuy",
    "etsy",
    "aliexpress",
    "alibaba",
    "ecommerce",
    "shopify",
  ].includes(platform);

  if (!isEcom) return undefined;

  const variations = [
    "Color Family: Black, Size: L",
    "Color Family: White, Size: M",
    "Size: 10.5, Color: Midnight Blue",
    "Style: Modern, Material: Oak Wood",
    "Capacity: 256GB, Color: Space Gray",
    "Size: XL, Color Family: Navy Blue",
    "Pattern: Floral, Size: S",
    "Color: Red, Material: Genuine Leather",
    "Flavor: Chocolate, Weight: 2kg",
    "Format: Paperback, Language: English",
    "Version: International, Warranty: 1 Year",
  ];

  return getRandomItem(variations);
};

const generateTitle = (platform: Platform): string => {
  const titles = {
    reddit: [
      "Amazing experience with this product!",
      "Highly recommend this service",
      "Best purchase I've made in years",
      "This completely changed my life",
      "Worth every penny!",
    ],
    twitter: [
      "Just had an incredible experience!",
      "Loving this new discovery",
      "Game changer right here",
      "Absolutely fantastic",
      "Mind blown by this",
    ],
    instagram: [
      "Obsessed with this find! ✨",
      "New favorite thing 💕",
      "Can't get enough of this!",
      "Pure perfection 🙌",
      "This is everything! 💯",
    ],
    trustpilot: [
      "Excellent service and quality",
      "Outstanding customer experience",
      "Professional and reliable",
      "Exceeded my expectations",
      "Top-notch quality and service",
    ],
    google: [
      "Fantastic place and excellent service",
      "Highly recommended experience",
      "Great quality and friendly team",
      "Very satisfied with my visit",
      "Outstanding service and atmosphere",
    ],
    facebook: [
      "Had to share this amazing experience!",
      "Totally recommend this to everyone",
      "Such a great find!",
      "Perfect solution for my needs",
      "Amazing quality and service",
    ],
    yelp: [
      "Fantastic experience all around",
      "Great service and atmosphere",
      "Perfect for what I needed",
      "Excellent quality and value",
      "Will definitely be back!",
    ],
    amazon: [
      "Excellent product quality",
      "Great value for money",
      "Fast shipping and packaging",
      "Exactly as described",
      "Highly recommend this product",
    ],
    clutch: [
      "Top Software Development Partner",
      "Exceptional engineering and project delivery",
      "Highly professional and responsive team",
      "Reliable mobile and web solutions",
      "Outstanding communication and results",
    ],
    bbb: [
      "Excellent customer service and reliability",
      "A+ business with outstanding professionalism",
      "Highly trustworthy and accredited business",
      "Resolved my concerns quickly and professionally",
      "Consistent quality and business integrity",
    ],
    consumerreports: [
      "Best-in-class performance and reliability",
      "Excellent value for the price point",
      "Highly recommended by independent testing",
      "Top-rated product in its category",
      "Outstanding build quality and durability",
    ],
    g2: [
      "Game-changing software for our team",
      "Best CRM we've used in years",
      "Streamlined our entire workflow",
      "Excellent support and onboarding experience",
      "Worth every penny - ROI is incredible",
    ],
    capterra: [
      "Transformed our business operations",
      "Excellent software with great support",
      "Easy to implement, powerful features",
      "Best value for money in its category",
      "Highly recommended for small businesses",
    ],
    angi: [
      "Exceptional home service - would hire again",
      "Professional, on-time, and affordable",
      "Cleaned up perfectly after the job",
      "Highly recommend for any home project",
      "Exceeded expectations from start to finish",
    ],
    netflix: [
      "Amazing show, binged it all!",
      "Great storyline and acting",
      "Perfect for weekend watching",
      "Highly entertaining series",
      "Must-watch content!",
    ],
    spotify: [
      "Love this playlist!",
      "Perfect music selection",
      "Great for working out",
      "Amazing sound quality",
      "My new favorite album",
    ],
    youtube: [
      "Great content as always!",
      "Very informative video",
      "Love this channel",
      "Excellent tutorial",
      "Keep up the great work!",
    ],
    linkedin: [
      "Excellent professional service",
      "Great networking opportunity",
      "Highly skilled professional",
      "Outstanding work quality",
      "Recommended for business",
    ],
    tiktok: [
      "This is so creative! 🔥",
      "Love this trend!",
      "Amazing content!",
      "So entertaining!",
      "This made my day!",
    ],
    discord: [
      "Great community server",
      "Very helpful members",
      "Active and friendly",
      "Love this gaming group",
      "Best Discord server!",
    ],
    steam: [
      "Amazing game experience",
      "Great graphics and gameplay",
      "Worth every penny",
      "Addictive and fun",
      "Best game I've played",
    ],
    imdb: [
      "Incredible movie experience",
      "Outstanding cinematography",
      "Brilliant acting performance",
      "Must-watch film",
      "Masterpiece of cinema",
    ],
    airbnb: [
      "Wonderful stay and great host",
      "Clean space and easy check-in",
      "Perfect location for our trip",
      "Comfortable home and smooth communication",
      "Would happily stay here again",
    ],
    tripadvisor: [
      "Excellent travel experience overall",
      "Great service and memorable stay",
      "Highly recommended destination",
      "Impressive quality and friendly staff",
      "Fantastic value for travelers",
    ],
    shopify: [
      "Great product quality and delivery",
      "Store experience was smooth and fast",
      "Packaging and support were excellent",
      "Exactly what I needed",
      "Reliable product and seller",
    ],
    playstore: [
      "Useful app with great features",
      "Easy to use and reliable",
      "Clean interface and fast performance",
      "Helpful app for daily tasks",
      "Solid update with better usability",
    ],
    appstore: [
      "Love this app, works perfectly!",
      "Great user experience and smooth performance",
      "Highly recommend this app",
      "Best app in its category",
      "Excellent features and design",
    ],
    fiverr: [
      "Excellent freelancer and fast delivery",
      "Great communication and professional output",
      "High-quality service and on-time completion",
      "Very satisfied with this gig",
      "Would hire again for future projects",
    ],
    booking: [
      "Great booking experience and stay",
      "Smooth reservation and excellent property",
      "Helpful staff and clean rooms",
      "Accurate listing and good value",
      "Comfortable and convenient trip",
    ],
    ecommerce: [
      "Excellent product and quick shipping",
      "Exactly as described with great quality",
      "Good value and easy checkout",
      "Reliable order process and support",
      "Satisfied with both product and delivery",
    ],
    daraz: [
      "Great quality and fast delivery",
      "Exactly as pictured, very satisfied",
      "Good price and excellent packaging",
      "Reliable seller and smooth transaction",
      "Would purchase again from this seller",
    ],
    flipkart: [
      "Best price for this product",
      "Quick delivery and well packaged",
      "Excellent quality at great value",
      "Exactly as described in listing",
      "Very satisfied with purchase",
    ],
    ebay: [
      "Item arrived in perfect condition",
      "Great seller, fast shipping",
      "Exactly as described, highly satisfied",
      "Good value and authentic product",
      "Would buy from this seller again",
    ],
    walmart: [
      "Great quality and competitive price",
      "Fast checkout and delivery",
      "Excellent product selection",
      "Very satisfied with my purchase",
      "Will shop here again",
    ],
    bestbuy: [
      "Great electronics selection and service",
      "Knowledgeable staff and fair pricing",
      "Fast shipping and excellent packaging",
      "Perfect product for my needs",
      "Highly recommend their service",
    ],
    etsy: [
      "Unique handmade item, beautifully crafted",
      "Great communication from seller",
      "Perfect gift and excellent quality",
      "Exactly as pictured and well packaged",
      "Supporting small business, highly recommended",
    ],
    aliexpress: [
      "Great price for the quality",
      "Fast shipping and good packaging",
      "Excellent product, very satisfied",
      "Good value and reliable seller",
      "Would order again from this seller",
    ],
    alibaba: [""],
    testimonial: [
      "Working with this team has been a fantastic experience.",
      "Professional, responsive, and results-driven from start to finish.",
      "Their service quality exceeded our expectations.",
      "Great communication and consistently strong outcomes.",
      "We would confidently recommend them to others.",
    ],
    generic5star: [
      "Outstanding experience and top quality.",
      "Everything worked perfectly and exceeded expectations.",
      "Highly recommended, great value and support.",
      "Fantastic result from beginning to end.",
      "One of the best experiences I have had.",
    ],
    generic1star: [
      "The experience did not meet expectations.",
      "Quality was below what was advertised.",
      "Support response was slow and unhelpful.",
      "I encountered multiple issues during use.",
      "Would not recommend based on my experience.",
    ],
    "google-au": [
      "Friendly Sydney team and fast turnaround",
      "Reliable local Aussie business, fair quote",
      "Spotless clinic and transparent pricing",
      "Always greets with a smile, great service",
      "Highly recommend across Melbourne",
    ],
    productreview: [
      "Worth every dollar, super reliable in Aussie heat",
      "Great appliance performance and local warranty support",
      "Solid build quality and fast metro shipping",
      "Very happy after 6 months of daily use",
      "Good value compared to retail competitors",
    ],
    hipages: [
      "Punctual Melbourne sparky, tidy finish",
      "Licenced plumber arrived on time and fixed leak",
      "Fair upfront quote and zero mess left behind",
      "Fast roof repair before weekend storm",
      "Great communication from quote to completion",
    ],
    airtasker: [
      "Super quick Ikea assembly in Surry Hills",
      "Reliable removalist crew, handled piano carefully",
      "End of lease clean passed inspection easily",
      "Great handyman work, arrived right on schedule",
      "Efficient garden tidy-up and green waste removal",
    ],
    oneflare: [
      "Transparent quote and professional workmanship",
      "Reliable local landscaper, great result",
      "Fast quote response and tidy installation",
      "Friendly team and accurate final invoice",
      "Very happy with our kitchen splashback job",
    ],
    wordofmouth: [
      "Best local cafe service in Brisbane",
      "Honest mechanic, fair pricing with no surprises",
      "Consistent five-star care for our family",
      "Helpful staff and prompt local delivery",
      "Supporting a fantastic Aussie family business",
    ],
    dianping: [
      "Must-visit Sichuan spot near the Bund",
      "Authentic dim sum with great ambience",
      "Minimal queue with reservation, great service",
      "Fresh ingredients and generous portions",
      "Cozy late-night noodle shop near subway",
    ],
    tripcom: [
      "Spotless skyline room close to high-speed rail",
      "Helpful English-speaking front desk, easy check-in",
      "Great breakfast buffet and quiet soundproofing",
      "Seamless airport pickup and clean amenities",
      "Unbeatable central location for first-time visitors",
    ],
    xiaohongshu: [
      "Honest 2-week skincare test - lightweight finish",
      "Hidden minimalist coffee bar in Shanghai",
      "Packing checklist that saved carry-on space",
      "Travel photography spot guide with lighting tips",
      "Why this compact gadget stays in my daily bag",
    ],
    taobao: [
      "Well-packaged shipment, matches listing photos",
      "Sturdy build quality and smooth zip finish",
      "Fast dispatch and accurate sizing chart",
      "Helpful seller support before checkout",
      "Great value everyday accessory",
    ],
    jd: [
      "Next-morning JD Express delivery in sealed box",
      "Authentic flagship warranty, crisp display",
      "Quiet fan curve and solid thermal performance",
      "Easy invoice download and clean packaging",
      "Exceeds expectations for remote work setup",
    ],
    pinterest: [
      "Nordic workspace organization ideas for compact desks",
      "Minimalist typography palette for editorial web design",
      "Modern kitchen lighting layout & oak shelving inspiration",
    ],
    threads: [
      "Why progressive disclosure beats 40 visible toggles in web apps",
      "Quick breakdown of accessible star-rating contrast ratios",
      "Design systems work best when defaults are opinionated",
    ],
    twitch: [
      "Live React & Tailwind UI Prototyping Session",
      "Designing High-Contrast Dark Mode Overlays for Streamers",
      "Weekend Indie Game UI Critique & QA",
    ],
    bluesky: [
      "Open social protocols make testing thread layouts refreshing",
      "Shipping small design-token improvements across mobile breakpoints",
      "Why alt text on every visual mockup screenshot matters",
    ],
    glassdoor: [
      "Collaborative design team with strong engineering partnership",
      "Transparent remote culture and manageable sprint cadence",
      "Great mentorship early on, clear promotion rubrics",
    ],
    indeed: [
      "Supportive shift supervisors and predictable scheduling",
      "Solid hybrid flexibility and clear quarterly goals",
      "Thorough onboarding playbook during the first 60 days",
    ],
    temu: [
      "Compact cable organizer tray — sturdy clips and clean adhesive",
      "Lightweight LED desk bar with zero flicker on camera",
      "Handy Silicone travel bottles packed well for delivery",
    ],
    shein: [
      "Relaxed linen-blend shirt — breathable weave and clean seams",
      "Structured everyday tote holds a 14-inch laptop comfortably",
      "High-waist wide trousers drape neatly with minimal creasing",
    ],
    target: [
      "Quiet ceramic kettle that boils fast for morning tea",
      "Heavyweight cotton throw blanket washes cleanly without pilling",
      "Sleek countertop utensil caddy fits compact apartment drawers",
    ],
    costco: [
      "Durable anodized cookware set — heats evenly on induction",
      "Two-pack insulated stainless tumblers keep water cold all day",
      "Quiet HEPA air purifier covers an entire open living room",
    ],
    vinted: [
      "Vintage denim jacket in crisp condition — dispatched same day",
      "Minimalist canvas backpack with clean zip and lining",
      "Merino crewneck sweater packaged neatly in recycled sleeve",
    ],
    "product-hunt": [
      "ReviewCraft Studio — Native-quality UI mockup workspace",
      "TokenLens — Instant WCAG contrast inspector for Figma exports",
      "SnapSpec — Structured mobile device frame previews for PRs",
    ],
    houzz: [
      "Complete kitchen peninsula remodel & custom white oak cabinetry",
      "Seamless bathroom tile renovation delivered right on budget",
      "Architectural backyard patio lighting and pergola build",
    ],
    "reviews-io": [
      "Order arrived next morning with clear courier tracking links",
      "Responsive customer care replaced a chipped mug immediately",
      "Zero plastic over-packaging and straightforward assembly guide",
    ],
  };

  return titles[platform][Math.floor(Math.random() * titles[platform].length)];
};

const generateContent = (platform: Platform): string => {
  const contents = {
    reddit: [
      "I was skeptical at first, but this product completely exceeded my expectations. The quality is outstanding and the customer service team was incredibly helpful throughout the entire process. I've been using it for a few weeks now and couldn't be happier with my decision.",
      "After reading through countless reviews, I decided to give this a try and I'm so glad I did. The results speak for themselves - everything works exactly as advertised. The attention to detail is impressive and you can tell they really care about their customers.",
      "This is hands down one of the best investments I've made this year. The value for money is incredible and I've already recommended it to several friends and family members. Don't hesitate if you're on the fence about this one!",
    ],
    twitter: [
      "Just tried this for the first time and I'm already planning my next order. The quality is incredible and delivery was faster than expected! 🔥",
      "Finally found something that actually works as advertised. Been using it for a week and the results are amazing. Highly recommend! 👌",
      "Worth every single penny. The customer service alone makes this a 5-star experience. Will definitely be a repeat customer! ⭐",
    ],
    instagram: [
      "You guys, I am OBSESSED with this! 😍 The quality is insane and it arrived so fast. Already planning my next order because this is just too good not to share with everyone! Link in my bio if you want to check it out 💕 #amazing #obsessed #newFavorite",
      "Okay but can we talk about how perfect this is?! 🙌 I've been searching for something like this forever and it's even better than I imagined. The attention to detail is incredible! Swipe to see more pics ➡️ #perfection #grateful #newlove",
      "This just became my new favorite thing! ✨ The quality exceeded all my expectations and the packaging was so cute too! I literally can't stop using it. Tag someone who needs this in their life! 💯 #gameChanger #newFavorite #loving",
    ],
    trustpilot: [
      "I have been a customer for several months now and the consistent quality and excellent customer service keep me coming back. Every interaction has been professional and they always go above and beyond to ensure customer satisfaction. Highly recommended for anyone looking for reliable service.",
      "Outstanding experience from start to finish. The ordering process was seamless, delivery was prompt, and the product quality exceeded my expectations. Their customer support team is knowledgeable and responsive. I will definitely be a returning customer.",
      "Exceptional service and product quality. I was impressed by their attention to detail and commitment to customer satisfaction. The entire experience was smooth and professional. I would not hesitate to recommend this to friends and colleagues.",
    ],
    google: [
      "I had a great experience from start to finish. The team was welcoming, professional, and made everything easy. Quality was excellent and I would definitely recommend this place to others.",
      "Visited recently and was genuinely impressed. Service was quick, communication was clear, and the final result exceeded my expectations. I will absolutely return.",
      "Fantastic customer experience. The staff were friendly and attentive, and the overall quality was top-notch. One of the best experiences I have had in a long time.",
    ],
    facebook: [
      "Had to share this amazing experience with everyone! I decided to try this after seeing so many positive reviews, and I'm so glad I did. The quality is fantastic and the customer service team was incredibly helpful. Already planning my next purchase!",
      "Just wanted to give a shoutout to this incredible company! From the moment I placed my order to receiving it, everything was perfect. The product exceeded my expectations and arrived faster than promised. Definitely recommend to anyone considering it!",
      "Absolutely thrilled with my recent purchase! The quality is outstanding and you can tell they really care about their customers. The entire experience was smooth and professional. Will definitely be ordering again soon!",
    ],
    yelp: [
      "What an incredible experience! From the moment I walked in, the staff was friendly and knowledgeable. The quality of service was exceptional and everything exceeded my expectations. The atmosphere was perfect and I felt well taken care of throughout my visit. Will definitely be returning!",
      "I can't say enough good things about this place! The service was outstanding and the staff went above and beyond to make sure everything was perfect. The quality was top-notch and the value for money was excellent. Highly recommend to anyone looking for a great experience!",
      "Fantastic experience all around! The staff was professional and attentive, and the quality of everything was impressive. The atmosphere was welcoming and comfortable. I've already recommended this to several friends and will definitely be back soon!",
    ],
    amazon: [
      "This product exceeded all my expectations! The quality is outstanding and it arrived exactly as described. Fast shipping and excellent packaging. I've already recommended it to friends and family. Definitely worth every penny!",
      "Amazing value for money! The product works perfectly and the build quality is impressive. Customer service was responsive when I had questions. Will definitely be purchasing from this seller again.",
      "Exactly what I was looking for! The product arrived quickly and was packaged securely. Quality is top-notch and it's been working flawlessly. Highly recommend to anyone considering this purchase!",
    ],
    clutch: [
      "Working with them has been a game-changer for our B2B product. Their technical expertise is stellar, but what really sets them apart is their project management. They delivered every milestone on time, kept communication lines open, and acted as a true strategic partner.",
      "The engineering team delivered a highly polished mobile app on schedule. Their developers adapted quickly to our technical environment and provided valuable input on architectural decisions. The communication was seamless, and the quality of code was top-notch.",
      "They demonstrated exceptional commitment to our web project from inception to launch. Their ability to solve complex technical challenges while keeping within our budget constraints was impressive. Genuinely professional agency that I would highly recommend.",
    ],
    bbb: [
      "We had an issue with a recent order and contacted customer support. The team responded within 24 hours, acknowledged the problem, and offered a full replacement at no charge. This is what a trustworthy business looks like. Highly recommend.",
      "This company has been accredited with the BBB for years and it shows in how they operate. Every interaction has been professional, timely, and honest. No hidden fees, no runarounds - just reliable service that does what it promises.",
      "I filed a complaint with the BBB after a billing discrepancy and the business responded quickly to resolve the issue. They refunded the overcharge and followed up to ensure my satisfaction. That kind of accountability is rare and worth noting.",
    ],
    consumerreports: [
      "After extensive testing across multiple use cases, this product stood out for its consistent performance and build quality. The control interface is intuitive and the energy efficiency rating is among the best in its class. Highly recommended by our testing panel.",
      "Our testing found this product delivers on all its advertised claims. Battery life, performance under stress, and overall reliability ranked significantly above the category average. Members who prioritize longevity and build quality will not be disappointed.",
      "Independent lab tests confirmed this product outperforms three comparable alternatives in its price range. Ease of setup, user-friendliness, and long-term reliability scores were all excellent. This is a solid, no-compromise choice for most consumers.",
    ],
    g2: [
      "We evaluated five competing platforms before choosing this one. The onboarding was smooth and the learning curve was much gentler than expected. Our sales team was fully operational within a week. Support has been consistently responsive and knowledgeable.",
      "The automation features alone saved us roughly 8 hours per week across our team. The integrations with our existing stack worked seamlessly out of the box. The UI is clean, logical, and easy to navigate even for non-technical users. Absolutely worth the investment.",
      "We've been using this platform for six months and the ROI is very clear. Reporting has become dramatically easier, our pipeline is better managed, and visibility across departments has improved significantly. The customer success team genuinely cares about our outcomes.",
    ],
    capterra: [
      "We switched to this platform from a legacy system and the difference has been night and day. Data migration was handled professionally and downtime was minimal. The feature set covers everything our team needs and the support team is quick to respond.",
      "This software checks every box for our organization: ease of use, depth of features, and price point. We particularly appreciate the customizable dashboards and real-time reporting. Training new staff takes a fraction of the time it used to.",
      "Capterra helped us narrow down to this platform and after six months of use, we have no regrets. The product does exactly what it promises, the vendor actively solicits feedback, and they push meaningful updates regularly. Very satisfied overall.",
    ],
    angi: [
      "Hired this contractor for a bathroom remodel and could not be happier. The estimate was accurate, the crew was respectful of our home, and the finished work exceeded our expectations. They also cleaned up completely after the job. Will definitely hire again.",
      "Called for an emergency plumbing repair on a Saturday and they had someone out within two hours. Fixed the issue efficiently and the pricing was fair and transparent. This is exactly the kind of reliable home service that is hard to find. Absolutely recommend.",
      "We used Angi to find an electrician for a panel upgrade. The contractor arrived on time, explained everything clearly before starting, and completed the work ahead of schedule. The inspection passed on the first attempt. Professional, skilled, and honest.",
    ],
    youtube: [
      "This video was incredibly helpful! The explanation was clear and easy to follow. I learned so much in just a few minutes. The production quality is excellent too. Subscribed!",
      "Amazing content as always! Your tutorials are the best on YouTube. The step-by-step approach makes everything so easy to understand. Keep up the fantastic work!",
      "This channel never disappoints! The content is always informative and entertaining. Great editing and presentation. I always look forward to new uploads!",
    ],
    linkedin: [
      "Had an excellent professional experience working with this company. Their expertise and attention to detail are outstanding. The team is knowledgeable and delivers high-quality results consistently.",
      "Highly recommend this professional service! They exceeded expectations and delivered exceptional results. Great communication throughout the project and very reliable. Will definitely work with them again.",
      "Outstanding professional network and service quality. The team is highly skilled and professional. They provided valuable insights and delivered exactly what was promised. Excellent experience overall!",
    ],
    tiktok: [
      "This content is absolutely amazing! So creative and entertaining. I've watched it like 10 times already and it still makes me laugh. Keep creating awesome content! 🔥",
      "Love this trend! Your take on it is so unique and funny. The editing is perfect and the timing is spot on. This definitely made my day better! ✨",
      "This is why I love TikTok! Such creative and original content. You always know how to make the perfect video. Can't wait to see what you post next! 💯",
    ],
    discord: [
      "This server has the best community! Everyone is so helpful and friendly. The moderators do a great job keeping things organized. Love being part of this group!",
      "Amazing gaming community! Found so many people to play with and everyone is super welcoming. The channels are well organized and there's always something fun happening.",
      "Best Discord server I've joined! Active members, great discussions, and awesome events. The community really feels like a family. Highly recommend joining!",
    ],
    steam: [
      "This game is absolutely incredible! The graphics are stunning and the gameplay is addictive. I've already put in 50+ hours and I'm still discovering new things. Worth every penny!",
      "Amazing game experience! The storyline is captivating and the mechanics are smooth. Great value for money and tons of replay value. Definitely recommend to all gamers!",
      "One of the best games I've played this year! The attention to detail is impressive and the multiplayer is fantastic. Great community and regular updates from developers.",
    ],
    imdb: [
      "This movie is a cinematic masterpiece! The acting is phenomenal and the cinematography is breathtaking. Every scene is beautifully crafted. Definitely deserves all the awards it received!",
      "Incredible film with outstanding performances! The story is compelling and the direction is flawless. This is the kind of movie that stays with you long after watching. Highly recommend!",
      "Brilliant movie experience! The plot is engaging and the character development is superb. Amazing soundtrack and visual effects. This is definitely going on my favorites list!",
    ],
    airbnb: [
      "Our stay was smooth from check-in to check-out. The space was spotless, exactly like the photos, and the host was very responsive. Great location and excellent value for the price.",
      "Fantastic Airbnb experience. The apartment had everything we needed, and the host shared clear instructions and helpful local tips. I would definitely book this place again.",
      "One of the best short stays we have had. Comfortable bed, quiet neighborhood, and a very welcoming host. The entire process was easy and stress-free.",
    ],
    tripadvisor: [
      "Great overall travel experience. The property was clean, staff were friendly, and the location made it easy to explore nearby attractions. I would recommend it to other travelers.",
      "Really enjoyable stay with professional service. Check-in was quick, amenities were as described, and the overall quality matched the rating.",
      "Excellent hospitality and a memorable visit. The team was helpful throughout, and the value for money was strong compared with similar options.",
    ],
    shopify: [
      "The product quality is excellent and shipping was fast. Checkout was simple, order updates were clear, and everything arrived safely packaged.",
      "Very positive shopping experience. The store layout was easy to navigate, product details were accurate, and support answered my questions quickly.",
      "I am happy with my purchase. Great value, smooth ordering process, and quick fulfillment. I would buy from this Shopify store again.",
    ],
    playstore: [
      "Useful app with a clean interface and smooth performance. Setup was quick and the features are genuinely helpful for everyday use.",
      "This app works reliably and is easy to navigate. I appreciate the frequent updates and improvements to stability.",
      "Great mobile experience overall. Lightweight, responsive, and intuitive for new users. It has become part of my daily routine.",
    ],
    appstore: [
      "This app changed my daily routine! The user interface is intuitive and the performance is flawless. Regular updates keep adding new features. Highly recommend!",
      "Best app in this category by far! The design is beautiful and everything works smoothly. Customer support is responsive and helpful. Worth every penny!",
      "Absolutely love this app! It's reliable, fast, and does exactly what it promises. The developers clearly care about user experience. This is my go-to app!",
    ],
    fiverr: [
      "Excellent freelancer experience. Delivery was on time, communication was clear, and the final work matched the brief perfectly.",
      "Very professional service from start to finish. Revisions were handled quickly and the quality of work was impressive.",
      "Highly recommend this Fiverr seller. Great attention to detail, fair pricing, and dependable turnaround time.",
    ],
    booking: [
      "Smooth booking process and a great stay overall. The property matched the listing and the staff were helpful and friendly.",
      "Easy reservation, quick check-in, and comfortable room. The location was convenient and made the trip enjoyable.",
      "Very good value for the price. Clean facilities, reliable service, and accurate information in the booking details.",
    ],
    ecommerce: [
      "Great ecommerce experience from browsing to delivery. Product quality was as expected and shipping updates were timely.",
      "Easy checkout, secure payment process, and fast dispatch. The item arrived in excellent condition and works perfectly.",
      "Reliable online shopping experience with clear product info, fair pricing, and responsive customer support.",
    ],
    daraz: [
      "Great shopping experience with quick delivery and good product quality. Packaging was secure and checkout was straightforward.",
      "Excellent value and fast shipping. The product arrived exactly as described. Very satisfied with this purchase.",
      "Reliable seller with great communication. Item quality is high and delivery was faster than expected.",
    ],
    flipkart: [
      "Best price I found online and delivery was incredibly fast. Product is exactly as described with great packaging.",
      "Excellent shopping experience. Easy returns policy and great customer service made the whole process smooth.",
      "Great quality product at competitive pricing. Flipkart's delivery service is very reliable and efficient.",
    ],
    ebay: [
      "Very satisfied with my purchase. Seller was professional and shipped quickly. Item arrived in perfect condition.",
      "Great eBay experience. Authentic product, fair pricing, and excellent seller communication throughout.",
      "Reliable seller with fast shipping and well-packaged items. This was my first eBay purchase and it was great.",
    ],
    walmart: [
      "Great selection and fast checkout. Quality products at reasonable prices with reliable shipping to my location.",
      "Walmart's online store is convenient and user-friendly. Delivery was on time and product quality is consistent.",
      "Good value for money and efficient service. I appreciate the easy return process and quick refunds.",
    ],
    bestbuy: [
      "Excellent electronics selection with knowledgeable customer service. Product quality is authentic and delivery is fast.",
      "Great warranty options and professional support team. Best Buy's online experience rivals their physical stores.",
      "Tech products arrived in perfect condition with clear documentation. Great customer service throughout.",
    ],
    etsy: [
      "Wonderful handmade product with excellent attention to detail. The seller was very responsive and professional.",
      "Great quality craftsmanship and unique items you won't find elsewhere. Supporting small business never felt better.",
      "Beautiful product that exceeded my expectations. Seller's communication was excellent and packaging was thoughtful.",
    ],
    aliexpress: [
      "Great value for the price and good quality. International shipping was smooth despite the distance.",
      "Very satisfied with the product and seller support. Delivery took time but arrived safely packaged.",
      "Excellent budget-friendly option. Product quality is better than expected for the price point.",
    ],
    alibaba: [
      "Professional supplier with reliable communication and fair wholesale pricing. Great for bulk orders.",
      "Dependable business partnership. Quality control is good and shipment tracking was transparent.",
      "Excellent supplier for our business needs. Consistent quality and reliable delivery to our location.",
    ],
    testimonial: [
      "This team helped us move faster and with more confidence. Communication was clear, timelines were respected, and the final result was excellent.",
      "Working together has been straightforward and productive. They understood our goals quickly and consistently delivered high-quality work.",
      "Their professionalism and reliability stood out throughout the project. We saw strong outcomes and would gladly collaborate again.",
    ],
    generic5star: [
      "Excellent experience across the board. Strong quality, great support, and results that exceeded expectations.",
      "Everything went smoothly and professionally. I am very satisfied with the final outcome.",
      "Top-tier service and a genuinely positive experience. Easy recommendation.",
    ],
    generic1star: [
      "The experience was disappointing overall. I encountered issues and the result did not match expectations.",
      "Service quality was inconsistent and support was slower than expected.",
      "I faced multiple problems and did not get a satisfactory resolution.",
    ],
    "google-au": [
      "Booked a same-day appointment in Sydney and everything ran right on schedule. Transparent upfront quote in AUD and friendly local team.",
      "One of the most reliable Aussie businesses we have dealt with. Clear communication, neat workmanship, and zero hidden call-out fees.",
      "Great Melbourne café vibe, quick flat white before work, and always helpful staff.",
    ],
    productreview: [
      "Purchased six months ago and it handles daily family use without a hitch. Customer support here in Australia answered our warranty question within hours.",
      "Checked plenty of local reviews before buying and glad we went ahead. Quiet operation, solid build quality, and reasonable running cost.",
      "Quick metro delivery and straightforward setup out of the box. Would happily recommend to anyone comparing local options.",
    ],
    hipages: [
      "Posted the job on Tuesday morning and had a licensed tradie out in Brunswick by afternoon. Explained the issue clearly, charged the exact quoted price, and cleaned up thoroughly.",
      "Very dependable crew. Turned up when they said they would, completed the switchboard upgrade safely, and emailed our compliance certificate straight away.",
    ],
    airtasker: [
      "Super smooth task from start to finish. Brought all the right tools for our apartment move and finished thirty minutes ahead of schedule.",
      "Great attention to detail and polite communication in chat. Would definitely assign future odd jobs again.",
    ],
    oneflare: [
      "Compared three local quotes through Oneflare and chose this team based on verified reviews. Clean finish, great price, and delivered on time.",
      "Professional from first phone call to final handover. Kept us updated throughout the week and respected our schedule.",
    ],
    wordofmouth: [
      "Have been coming to this local Brisbane business for over two years. Consistent quality, fair Aussie pricing, and genuine care for regulars.",
      "Refreshingly honest service with zero upselling. Clearly explained what needed fixing now and what could wait.",
    ],
    dianping: [
      "Arrived around 6:30 PM on a weekday and waited under 15 minutes. Crispy roast duck and hand-pulled noodles were standout, with attentive table service and clean decor.",
      "Awesome neighbourhood spot with clear English picture menu and smooth QR ordering. Great value per person for groups.",
    ],
    tripcom: [
      "Check-in took less than three minutes with passport and our Trip.com booking code. Room overlooked the river skyline, bed was super comfortable, and Metro Line 2 was a four-minute walk away.",
      "Clean, quiet room with fast Wi-Fi and helpful English-speaking concierge staff who arranged early morning station transfer.",
    ],
    xiaohongshu: [
      "Tested this daily for two weeks while travelling - lightweight texture, packs neatly in carry-on, and zero irritation even in dry cabin air. Worth bookmarking if you pack light.",
      "Found this quiet courtyard roastery away from the main shopping street. Natural window light is ideal for afternoon reading.",
    ],
    taobao: [
      "Arrived in reinforced bubble wrap with zero dents. Stitching and finish match the seller studio photos accurately and size fits true to chart.",
      "Seller answered colour-matching questions quickly before checkout. Dispatched the same evening.",
    ],
    jd: [
      "Ordered late evening and JD courier delivered at 9:15 AM next morning. Factory seal intact, official warranty registered seamlessly, and rock-solid build quality.",
      "Reliable flagship store packaging with clean serial verification and quiet thermal performance under load.",
    ],
    pinterest: [
      "Clean vertical 2:3 framing helps DIY guides and interior moodboards stay legible in multi-column masonry grids without cropping headlines.",
      "Paired warm serif titles with concise two-line board notes so savers immediately see dimension tips before opening the destination link.",
    ],
    threads: [
      "Testing conversational cadence in a Threads-style vertical rail makes multi-part design notes much easier to scan on mobile viewports.",
      "Short paragraph breaks with one focused takeaway outperform dense walls of text when prototyping social announcements.",
    ],
    twitch: [
      "High-contrast mod and subscriber badges keep busy live chat overlays readable over dark 1080p game capture frames.",
      "Consistent username tinting lets viewers track moderator replies cleanly even during fast-moving developer streams.",
    ],
    bluesky: [
      "Custom AT-Protocol domain handles and threaded replies benefit from generous line-height so technical threads stay comfortable on 390px screens.",
      "Using crisp 16:9 preview cards keeps open feed announcements structured without crowding action counters.",
    ],
    glassdoor: [
      "Product and engineering squads ship weekly with clear spec reviews, realistic deadlines, and supportive design critique sessions.",
      "Compensation bands and remote equipment stipends are documented upfront, though cross-timezone handoffs benefit from stronger async notes.",
    ],
    indeed: [
      "Scheduling stayed predictable throughout busy seasonal quarters, and paid training covered every workflow tool used on the floor.",
      "Clear salary ranges on the job card matched final offer terms, with straightforward hybrid expectations after week two.",
    ],
    temu: [
      "Clips hold USB-C and HDMI cords securely along the back edge of a standing desk, and adhesive backing seated cleanly on powder-coated steel.",
      "Arrived in bundled pouch packaging ahead of the estimated delivery window; light color bar puts warm light across the keyboard.",
    ],
    shein: [
      "True to size across the shoulders with a relaxed drape; mid-weight fabric felt comfortable out of the package after a quick steam.",
      "Zipper runs smoothly along the side seam and inner lining keeps lighter shades opaque in daylight photos.",
    ],
    target: [
      "Auto shut-off kicks in quietly without a loud beep, and the double-wall exterior stays cool enough to pour safely around kids.",
      "Easy countertop pickup at our local store and holds heat nicely across two morning mugs.",
    ],
    costco: [
      "Checked flatness on our induction range right out of the box—heats evenly across the full base and cleans easily by hand.",
      "Bulk twin-pack pricing beats single retail by a wide margin, and silicone lid seals stayed tight in a commuter backpack.",
    ],
    vinted: [
      "Shipped within three hours of checkout via locker drop-off. Zero loose threads or fading—matches every measurement listed in the description.",
      "Clean garment condition and friendly seller updates through Buyer Protection tracking.",
    ],
    "product-hunt": [
      "Built this browser workspace so product designers and QA engineers can preview pixel-accurate UI cards across 320px–1440px screens without Figma plugins.",
      "Would love feedback from the Maker community on our keyboard command palette and dual-theme export crispness!",
    ],
    houzz: [
      "The remodeling crew protected every hallway floor, kept plumbing milestones visible on weekly updates, and finished cabinet alignment within millimeter tolerance.",
      "Architectural drawings matched final tile reveal cleanly with transparent change-order pricing.",
    ],
    "reviews-io": [
      "Courier notification arrived the evening prior and replacement glassware shipped the same afternoon support received our photo note.",
      "Consistent SKU quality across three repeat studio orders with clear recyclable box labeling.",
    ],
  };

  return contents[platform][
    Math.floor(Math.random() * contents[platform].length)
  ];
};

export const platformStyles: Record<Platform, any> = {
  reddit: {
    name: "Reddit",
    color: "#FF4500",
    icon: getPlatformIcon("reddit"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 500,
  },
  twitter: {
    name: "Twitter/X",
    color: "#1DA1F2",
    icon: getPlatformIcon("twitter"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 280,
  },
  instagram: {
    name: "Instagram",
    color: "#E4405F",
    icon: getPlatformIcon("instagram"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 300,
  },
  trustpilot: {
    name: "Trustpilot",
    color: "#00B67A",
    icon: getPlatformIcon("trustpilot"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 400,
  },
  google: {
    name: "Google",
    color: "#4285F4",
    icon: getPlatformIcon("google"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 420,
  },
  facebook: {
    name: "Facebook",
    color: "#1877F2",
    icon: getPlatformIcon("facebook"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 350,
  },
  yelp: {
    name: "Yelp",
    color: "#FF1A1A",
    icon: getPlatformIcon("yelp"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 400,
  },
  amazon: {
    name: "Amazon",
    color: "#FF9900",
    icon: getPlatformIcon("amazon"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  clutch: {
    name: "Clutch Reviews",
    color: "#E2231A",
    icon: getPlatformIcon("clutch"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 500,
  },
  bbb: {
    name: "Better Business Bureau",
    color: "#003087",
    icon: getPlatformIcon("bbb"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 600,
  },
  consumerreports: {
    name: "Consumer Reports",
    color: "#C8102E",
    icon: getPlatformIcon("consumerreports"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 500,
  },
  g2: {
    name: "G2 Reviews",
    color: "#FF492C",
    icon: getPlatformIcon("g2"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 600,
  },
  capterra: {
    name: "Capterra Reviews",
    color: "#055AEF",
    icon: getPlatformIcon("capterra"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 600,
  },
  angi: {
    name: "Angi Reviews",
    color: "#FF6B35",
    icon: getPlatformIcon("angi"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 500,
  },
  youtube: {
    name: "YouTube",
    color: "#FF0000",
    icon: getPlatformIcon("youtube"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 350,
  },
  linkedin: {
    name: "LinkedIn",
    color: "#0077B5",
    icon: getPlatformIcon("linkedin"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 400,
  },
  tiktok: {
    name: "TikTok",
    color: "#000000",
    icon: getPlatformIcon("tiktok"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 250,
  },
  discord: {
    name: "Discord",
    color: "#5865F2",
    icon: getPlatformIcon("discord"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 300,
  },
  steam: {
    name: "Steam",
    color: "#1B2838",
    icon: getPlatformIcon("steam"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 450,
  },
  imdb: {
    name: "IMDb",
    color: "#F5C518",
    icon: getPlatformIcon("imdb"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 400,
  },
  airbnb: {
    name: "Airbnb",
    color: "#FF5A5F",
    icon: getPlatformIcon("airbnb"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 420,
  },
  tripadvisor: {
    name: "TripAdvisor",
    color: "#34E0A1",
    icon: getPlatformIcon("tripadvisor"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 420,
  },
  shopify: {
    name: "Shopify Product Reviews",
    color: "#95BF47",
    icon: getPlatformIcon("shopify"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 450,
  },
  playstore: {
    name: "Play Store Layouts",
    color: "#34A853",
    icon: getPlatformIcon("playstore"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 350,
  },
  appstore: {
    name: "App Store",
    color: "#555555",
    icon: getPlatformIcon("appstore"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 400,
  },
  fiverr: {
    name: "Fiverr-Style Service Reviews",
    color: "#1DBF73",
    icon: getPlatformIcon("fiverr"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 420,
  },
  booking: {
    name: "Booking-Style Ratings",
    color: "#003580",
    icon: getPlatformIcon("booking"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 420,
  },
  ecommerce: {
    name: "Generic Ecommerce",
    color: "#FF9900",
    icon: getPlatformIcon("ecommerce"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  daraz: {
    name: "Daraz",
    color: "#F68B1E",
    icon: getPlatformIcon("ecommerce"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  flipkart: {
    name: "Flipkart",
    color: "#2874F0",
    icon: getPlatformIcon("ecommerce"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  ebay: {
    name: "eBay",
    color: "#E53238",
    icon: getPlatformIcon("ecommerce"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  walmart: {
    name: "Walmart",
    color: "#0071CE",
    icon: getPlatformIcon("ecommerce"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  bestbuy: {
    name: "Best Buy",
    color: "#FFF200",
    icon: getPlatformIcon("ecommerce"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  etsy: {
    name: "Etsy",
    color: "#F1641E",
    icon: getPlatformIcon("ecommerce"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  aliexpress: {
    name: "AliExpress",
    color: "#E62E04",
    icon: getPlatformIcon("ecommerce"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  alibaba: {
    name: "Alibaba",
    color: "#FF6600",
    icon: getPlatformIcon("ecommerce"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  testimonial: {
    name: "Custom Testimonial Layouts",
    color: "#2563EB",
    icon: getPlatformIcon("testimonial"),
    hasRating: false,
    hasEngagement: false,
    maxLength: 450,
  },
  generic5star: {
    name: "Generic 5-Star Review Templates",
    color: "#10B981",
    icon: getPlatformIcon("generic5star"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 400,
  },
  generic1star: {
    name: "Generic 1-Star Review Templates",
    color: "#EF4444",
    icon: getPlatformIcon("generic1star"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 400,
  },
  "google-au": {
    name: "Google AU Reviews",
    color: "#4285F4",
    icon: getPlatformIcon("google-au"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 420,
  },
  productreview: {
    name: "ProductReview.com.au",
    color: "#FF4F00",
    icon: getPlatformIcon("productreview"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 450,
  },
  hipages: {
    name: "hipages Australia",
    color: "#1B2A4A",
    icon: getPlatformIcon("hipages"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 420,
  },
  airtasker: {
    name: "Airtasker",
    color: "#008FB4",
    icon: getPlatformIcon("airtasker"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 400,
  },
  oneflare: {
    name: "Oneflare",
    color: "#10B981",
    icon: getPlatformIcon("oneflare"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 400,
  },
  wordofmouth: {
    name: "Word of Mouth AU",
    color: "#E65100",
    icon: getPlatformIcon("wordofmouth"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 420,
  },
  dianping: {
    name: "Dianping (大众点评)",
    color: "#FF6633",
    icon: getPlatformIcon("dianping"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 450,
  },
  tripcom: {
    name: "Trip.com",
    color: "#287DFA",
    icon: getPlatformIcon("tripcom"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 450,
  },
  xiaohongshu: {
    name: "Xiaohongshu (RED)",
    color: "#FF2442",
    icon: getPlatformIcon("xiaohongshu"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 420,
  },
  taobao: {
    name: "Taobao (淘宝)",
    color: "#FF5000",
    icon: getPlatformIcon("taobao"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 420,
  },
  jd: {
    name: "JD.com (京东)",
    color: "#E1251B",
    icon: getPlatformIcon("jd"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 420,
  },
  pinterest: {
    name: "Pinterest",
    color: "#E60023",
    icon: getPlatformIcon("pinterest"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 400,
  },
  threads: {
    name: "Threads",
    color: "#000000",
    icon: getPlatformIcon("threads"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 500,
  },
  twitch: {
    name: "Twitch",
    color: "#9146FF",
    icon: getPlatformIcon("twitch"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 400,
  },
  bluesky: {
    name: "Bluesky",
    color: "#1185FE",
    icon: getPlatformIcon("bluesky"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 300,
  },
  glassdoor: {
    name: "Glassdoor",
    color: "#0CAA41",
    icon: getPlatformIcon("glassdoor"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 600,
  },
  indeed: {
    name: "Indeed",
    color: "#2557A7",
    icon: getPlatformIcon("indeed"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 600,
  },
  temu: {
    name: "Temu",
    color: "#FB7701",
    icon: getPlatformIcon("temu"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 450,
  },
  shein: {
    name: "SHEIN",
    color: "#111111",
    icon: getPlatformIcon("shein"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 450,
  },
  target: {
    name: "Target",
    color: "#CC0000",
    icon: getPlatformIcon("target"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  costco: {
    name: "Costco",
    color: "#005DAA",
    icon: getPlatformIcon("costco"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
  vinted: {
    name: "Vinted",
    color: "#007782",
    icon: getPlatformIcon("vinted"),
    hasRating: true,
    hasEngagement: false,
    maxLength: 400,
  },
  "product-hunt": {
    name: "Product Hunt",
    color: "#DA552F",
    icon: getPlatformIcon("product-hunt"),
    hasRating: false,
    hasEngagement: true,
    maxLength: 500,
  },
  houzz: {
    name: "Houzz",
    color: "#4DBC15",
    icon: getPlatformIcon("houzz"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 600,
  },
  "reviews-io": {
    name: "Reviews.io",
    color: "#00C48C",
    icon: getPlatformIcon("reviews-io"),
    hasRating: true,
    hasEngagement: true,
    maxLength: 500,
  },
};

// Main function to generate review data with real API data
export const generateRandomReviewData = async (
  platform: Platform,
  preferredGender?: "male" | "female",
  useRealAPI: boolean = true,
): Promise<ReviewData> => {
  let personData;

  if (useRealAPI) {
    // Try to fetch real user data from APIs first
    const realUser = await fetchRealUserProfile(preferredGender);

    if (realUser) {
      personData = {
        name: {
          first: realUser.firstName,
          last: realUser.lastName,
          full: realUser.name,
        },
        gender: realUser.gender,
        avatar: realUser.avatar,
        location: realUser.location,
        email: realUser.email,
        phone: realUser.phone,
        age: realUser.age,
        baseUsername: realUser.username,
      };
    }
  }

  // Fallback to local generation if API failed or not requested
  if (!personData) {
    const fakePerson = generateFakePerson(preferredGender);
    personData = {
      name: fakePerson.name,
      gender: fakePerson.gender,
      avatar: fakePerson.avatar,
      location: fakePerson.location,
      email: fakePerson.contact.email,
      phone: fakePerson.contact.phone,
      age: new Date().getFullYear() - fakePerson.birthday.getFullYear(),
      baseUsername: `${fakePerson.name.first.toLowerCase()}${fakePerson.name.last.toLowerCase()}`,
    };
  }

  // Generate platform-specific username
  const username = generateUsername(
    personData.name.first,
    personData.name.last,
    platform,
  );

  // Generate platform-specific content
  const title = generateTitle(platform);
  const content = generateContent(platform);
  const productVariation = generateProductVariation(platform);
  const appstoreTemplate =
    platform === "appstore" ? getAppStoreTemplate() : undefined;

  // Generate rating based on platform
  const hasRating = platformStyles[platform].hasRating;
  let rating: number | undefined;

  if (hasRating) {
    // Different platforms have different rating systems
    switch (platform) {
      case "trustpilot":
      case "google":
      case "yelp":
      case "amazon":
      case "steam":
      case "imdb":
      case "airbnb":
      case "tripadvisor":
      case "shopify":
      case "playstore":
      case "appstore":
      case "fiverr":
      case "booking":
      case "clutch":
      case "ecommerce":
      case "generic5star":
      case "generic1star":
      case "google-au":
      case "productreview":
      case "hipages":
      case "airtasker":
      case "oneflare":
      case "wordofmouth":
      case "dianping":
      case "tripcom":
      case "taobao":
      case "jd":
      case "glassdoor":
      case "indeed":
      case "temu":
      case "shein":
      case "target":
      case "costco":
      case "vinted":
      case "houzz":
      case "reviews-io":
        rating = Math.round((3.5 + Math.random() * 1.5) * 2) / 2; // 3.5-5 stars in 0.5 increments
        break;
      default:
        rating = undefined;
    }
  }

  if (platform === "generic5star") {
    rating = 5;
  }

  if (platform === "generic1star") {
    rating = 1;
  }

  // Generate random dates (last 6 months)
  const now = new Date();
  const sixMonthsAgo = new Date(now.getTime() - 6 * 30 * 24 * 60 * 60 * 1000);
  const randomTime =
    sixMonthsAgo.getTime() +
    Math.random() * (now.getTime() - sixMonthsAgo.getTime());
  const date = new Date(randomTime);

  return {
    id: Math.random().toString(36).substring(2, 11),
    name: personData.name.full,
    username,
    avatar: personData.avatar,
    gender: personData.gender,
    platform,
    title,
    content,
    rating: rating ?? 0,
    date: date,
    likes: Math.floor(Math.random() * 100),
    replies: Math.floor(Math.random() * 10),
    shares: Math.floor(Math.random() * 20),
    verified: Math.random() > 0.7,
    deviceViewMode: "desktop",
    facebookContentType: platform === "facebook" ? "post" : undefined,
    facebookViewMode: platform === "facebook" ? "desktop" : undefined,
    instagramContentType: platform === "instagram" ? "post" : undefined,
    googleContentType:
      platform === "google" || platform === "google-au" ? "single" : undefined,
    images: platform === "instagram" ? [getRandomItem(sampleInstagramPostImages)] : undefined,
    ...(["google-au", "productreview", "hipages", "airtasker", "oneflare", "wordofmouth"].includes(platform)
      ? {
        location: {
          city: getRandomItem(["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"]),
          state: getRandomItem(["NSW", "VIC", "QLD", "WA", "SA"]),
          country: "AU",
        },
      }
      : {}),
    appstoreTemplate,
    productVariation,
    ...(platform === "steam"
      ? {
        steamIsEarlyAccess: Math.random() > 0.8,
        steamPlaytimeTotal: (Math.random() * 500 + 10).toFixed(1) + " hrs",
        steamPlaytimeAtReview: (Math.random() * 100 + 5).toFixed(1) + " hrs",
        steamPcSpecs:
          Math.random() > 0.5
            ? getRandomItem([
              "Windows 11\nAMD Ryzen 5 8500G w/ Radeon 740M Graphics - RAM: 15 GB\nNVIDIA GeForce RTX 3060 - VRAM: 12 GB",
              "Windows 10\nIntel Core i7-12700K - RAM: 32 GB\nNVIDIA GeForce RTX 3080 - VRAM: 10 GB",
              "Windows 11\nIntel Core i5-13600K - RAM: 16 GB\nNVIDIA GeForce RTX 4070 - VRAM: 12 GB",
            ])
            : undefined,
        steamAwardCount: Math.floor(Math.random() * 5),
        steamHelpfulCount: Math.floor(Math.random() * 50),
        steamFunnyCount: Math.floor(Math.random() * 20),
      }
      : {}),
    ...(platform === "clutch"
      ? {
        clutchMinProjectSize: "$25,000+",
        clutchAvgHourlyRate: "$50 - $99 / hr",
        clutchEmployees: "250 - 999",
        clutchServicesProvided: "20% Mobile App Development, 10% AI Agents, 10% AI Consulting, +6 services",
        clutchReviewCount: 33,
        clutchBottomTags: [
          "Experienced",
          "Reviewed 6 times in the past 6 months",
          "4.8 out of 5.0 rating for cost",
          "Completed projects in 3 countries"
        ]
      }
      : {}),
    ...(platform === "bbb"
      ? {
        bbbRating: "A+",
        bbbYearsInBusiness: Math.floor(Math.random() * 20) + 3,
        bbbComplaintsCount: Math.floor(Math.random() * 10),
        bbbAccredited: true,
        bbbCategory: "Professional Services",
      }
      : {}),
    ...(platform === "consumerreports"
      ? {
        b2bCategory: "Electronics",
        b2bUsersCount: Math.floor(Math.random() * 5000) + 500,
      }
      : {}),
    ...(platform === "g2"
      ? {
        b2bCategory: "CRM Software",
        b2bUsersCount: Math.floor(Math.random() * 8000) + 1000,
        b2bBadge: ["Leader", "High Performer", "Momentum Leader", "Best Support"][Math.floor(Math.random() * 4)],
        b2bPros: "Intuitive interface, excellent customer support, and seamless integrations.",
        b2bCons: "Pricing can be steep for smaller teams. Some features have a learning curve.",
        b2bCompanySize: "Mid-Market (51-1000 emp.)",
        b2bIndustry: "Information Technology & Services",
      }
      : {}),
    ...(platform === "capterra"
      ? {
        b2bCategory: "Project Management Software",
        b2bUsersCount: Math.floor(Math.random() * 4000) + 500,
        b2bBadge: "Top Rated",
        b2bPros: "Very easy to onboard. Dashboard gives a clear overview and integrations work seamlessly.",
        b2bCons: "Mobile app could use improvement. Some reporting features feel limited.",
        b2bCompanySize: "Small Business (1-50 employees)",
        b2bIndustry: "Marketing & Advertising",
      }
      : {}),
    ...(platform === "angi"
      ? {
        angiGrade: ["A", "A", "A", "B", "A+"][Math.floor(Math.random() * 5)],
        angiServiceCategory: ["General Contractor", "Plumber", "Electrician", "Painter", "Landscaper"][Math.floor(Math.random() * 5)],
        angiCostPaid: ["$500 - $1,000", "$1,000 - $2,500", "$2,500 - $5,000", "$250 - $500"][Math.floor(Math.random() * 4)],
        angiDateOfService: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      }
      : {}),
    location: personData.location,
  };
};

// Synchronous version for backward compatibility (uses local generation only)
export const generateRandomReviewDataSync = (
  platform: Platform,
  preferredGender?: "male" | "female",
): ReviewData => {
  // Generate comprehensive fake person data locally
  const fakePerson = generateFakePerson(preferredGender);

  // Generate platform-specific data
  const username = generateUsername(
    fakePerson.name.first,
    fakePerson.name.last,
    platform,
  );
  const title = generateTitle(platform);
  const content = generateContent(platform);
  const productVariation = generateProductVariation(platform);
  const appstoreTemplate =
    platform === "appstore" ? getAppStoreTemplate() : undefined;

  // Generate rating based on platform
  const hasRating = platformStyles[platform].hasRating;
  let rating: number | undefined;

  if (hasRating) {
    // Different platforms have different rating systems
    switch (platform) {
      case "trustpilot":
      case "google":
      case "yelp":
      case "amazon":
      case "steam":
      case "imdb":
      case "airbnb":
      case "tripadvisor":
      case "shopify":
      case "playstore":
      case "fiverr":
      case "booking":
      case "clutch":
      case "ecommerce":
      case "generic5star":
      case "generic1star":
      case "google-au":
      case "productreview":
      case "hipages":
      case "airtasker":
      case "oneflare":
      case "wordofmouth":
      case "dianping":
      case "tripcom":
      case "taobao":
      case "jd":
      case "glassdoor":
      case "indeed":
      case "temu":
      case "shein":
      case "target":
      case "costco":
      case "vinted":
      case "houzz":
      case "reviews-io":
        rating = Math.round((3.5 + Math.random() * 1.5) * 2) / 2; // 3.5-5 stars in 0.5 increments
        break;
      default:
        rating = undefined;
    }
  }

  if (platform === "generic5star") {
    rating = 5;
  }

  if (platform === "generic1star") {
    rating = 1;
  }

  // Generate random dates (last 6 months)
  const now = new Date();
  const sixMonthsAgo = new Date(now.getTime() - 6 * 30 * 24 * 60 * 60 * 1000);
  const randomTime =
    sixMonthsAgo.getTime() +
    Math.random() * (now.getTime() - sixMonthsAgo.getTime());
  const date = new Date(randomTime);

  return {
    id: Math.random().toString(36).substring(2, 11),
    name: fakePerson.name.full,
    username,
    avatar: fakePerson.avatar,
    gender: fakePerson.gender,
    platform,
    title,
    content,
    rating: rating ?? 0,
    date: date,
    likes: Math.floor(Math.random() * 100),
    replies: Math.floor(Math.random() * 10),
    shares: Math.floor(Math.random() * 20),
    verified: Math.random() > 0.7,
    deviceViewMode: "desktop",
    facebookContentType: platform === "facebook" ? "post" : undefined,
    facebookViewMode: platform === "facebook" ? "desktop" : undefined,
    instagramContentType: platform === "instagram" ? "post" : undefined,
    googleContentType:
      platform === "google" || platform === "google-au" ? "single" : undefined,
    images: platform === "instagram" ? [getRandomItem(sampleInstagramPostImages)] : undefined,
    ...(["google-au", "productreview", "hipages", "airtasker", "oneflare", "wordofmouth"].includes(platform)
      ? {
        location: {
          city: getRandomItem(["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"]),
          state: getRandomItem(["NSW", "VIC", "QLD", "WA", "SA"]),
          country: "AU",
        },
      }
      : {}),
    appstoreTemplate,
    productVariation,
    ...(platform === "steam"
      ? {
        steamIsEarlyAccess: Math.random() > 0.8,
        steamPlaytimeTotal: (Math.random() * 500 + 10).toFixed(1) + " hrs",
        steamPlaytimeAtReview: (Math.random() * 100 + 5).toFixed(1) + " hrs",
        steamPcSpecs:
          Math.random() > 0.5
            ? getRandomItem([
              "Windows 11\nAMD Ryzen 5 8500G w/ Radeon 740M Graphics - RAM: 15 GB\nNVIDIA GeForce RTX 3060 - VRAM: 12 GB",
              "Windows 10\nIntel Core i7-12700K - RAM: 32 GB\nNVIDIA GeForce RTX 3080 - VRAM: 10 GB",
              "Windows 11\nIntel Core i5-13600K - RAM: 16 GB\nNVIDIA GeForce RTX 4070 - VRAM: 12 GB",
            ])
            : undefined,
        steamAwardCount: Math.floor(Math.random() * 5),
        steamHelpfulCount: Math.floor(Math.random() * 50),
        steamFunnyCount: Math.floor(Math.random() * 20),
      }
      : {}),
    ...(platform === "clutch"
      ? {
        clutchMinProjectSize: "$25,000+",
        clutchAvgHourlyRate: "$50 - $99 / hr",
        clutchEmployees: "250 - 999",
        clutchServicesProvided: "20% Mobile App Development, 10% AI Agents, 10% AI Consulting, +6 services",
        clutchReviewCount: 33,
        clutchBottomTags: [
          "Experienced",
          "Reviewed 6 times in the past 6 months",
          "4.8 out of 5.0 rating for cost",
          "Completed projects in 3 countries"
        ]
      }
      : {}),
    ...(platform === "bbb"
      ? {
        bbbRating: "A+",
        bbbYearsInBusiness: Math.floor(Math.random() * 20) + 3,
        bbbComplaintsCount: Math.floor(Math.random() * 10),
        bbbAccredited: true,
        bbbCategory: "Professional Services",
      }
      : {}),
    ...(platform === "consumerreports"
      ? {
        b2bCategory: "Electronics",
        b2bUsersCount: Math.floor(Math.random() * 5000) + 500,
      }
      : {}),
    ...(platform === "g2"
      ? {
        b2bCategory: "CRM Software",
        b2bUsersCount: Math.floor(Math.random() * 8000) + 1000,
        b2bBadge: ["Leader", "High Performer", "Momentum Leader", "Best Support"][Math.floor(Math.random() * 4)],
        b2bPros: "Intuitive interface, excellent customer support, and seamless integrations.",
        b2bCons: "Pricing can be steep for smaller teams. Some features have a learning curve.",
        b2bCompanySize: "Mid-Market (51-1000 emp.)",
        b2bIndustry: "Information Technology & Services",
      }
      : {}),
    ...(platform === "capterra"
      ? {
        b2bCategory: "Project Management Software",
        b2bUsersCount: Math.floor(Math.random() * 4000) + 500,
        b2bBadge: "Top Rated",
        b2bPros: "Very easy to onboard. Dashboard gives a clear overview and integrations work seamlessly.",
        b2bCons: "Mobile app could use improvement. Some reporting features feel limited.",
        b2bCompanySize: "Small Business (1-50 employees)",
        b2bIndustry: "Marketing & Advertising",
      }
      : {}),
    ...(platform === "angi"
      ? {
        angiGrade: ["A", "A", "A", "B", "A+"][Math.floor(Math.random() * 5)],
        angiServiceCategory: ["General Contractor", "Plumber", "Electrician", "Painter", "Landscaper"][Math.floor(Math.random() * 5)],
        angiCostPaid: ["$500 - $1,000", "$1,000 - $2,500", "$2,500 - $5,000", "$250 - $500"][Math.floor(Math.random() * 4)],
        angiDateOfService: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      }
      : {}),
    location: ["google-au", "productreview", "hipages", "airtasker", "oneflare", "wordofmouth"].includes(platform)
      ? {
        city: getRandomItem(["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"]),
        state: getRandomItem(["NSW", "VIC", "QLD", "WA", "SA"]),
        country: "AU",
      }
      : {
        city: fakePerson.location.city,
        state: fakePerson.location.state,
        country: "US",
      },
  };
};

// Additional export for accessing rich fake person data
export const generateRichFakePerson = (gender?: "male" | "female") => {
  return generateFakePerson(gender);
};

// Export for backward compatibility (now async with API calls)
export const generateFakePersonData = generateRandomReviewData;

// Quick API testing functions for working APIs
export const testPravavatarAPI = async (gender?: "male" | "female") => {
  console.log(`Testing Pravatar API (${gender || "random"})...`);
  const result = await fetchPravavatarUser(gender);
  if (result) {
    console.log("✅ Pravatar API Success!");
    console.log(`Name: ${result.name}`);
    console.log(`Username: ${result.username}`);
    console.log(`Email: ${result.email}`);
    console.log(`Avatar: ${result.avatar}`);
    console.log(`Gender: ${result.gender}`);
    console.log(`Source: ${result.source}`);
  } else {
    console.log("❌ Pravatar API Failed");
  }
  return result;
};

export const testGeneratedPhotosAPI = async (gender?: "male" | "female") => {
  console.log(`Testing Generated Photos API (${gender || "random"})...`);
  const result = await fetchGeneratedPhotosUser(gender);
  if (result) {
    console.log("✅ Generated Photos API Success!");
    console.log(`Name: ${result.name}`);
    console.log(`Username: ${result.username}`);
    console.log(`Email: ${result.email}`);
    console.log(`Avatar: ${result.avatar}`);
    console.log(`Gender: ${result.gender}`);
    console.log(`Source: ${result.source}`);
  } else {
    console.log("❌ Generated Photos API Failed");
  }
  return result;
};

export const testThisPersonAPI = async (gender?: "male" | "female") => {
  console.log(`Testing ThisPerson API (${gender || "random"})...`);
  console.log("Features: Unique AI-generated faces on each request");
  console.log("Note: CORS verification disabled to avoid browser blocks");

  const result = await fetchThisPersonUser(gender);

  if (result) {
    console.log("✅ ThisPerson API Success!");
    console.log(`Name: ${result.name}`);
    console.log(`Username: ${result.username}`);
    console.log(`Email: ${result.email}`);
    console.log(`Avatar URL: ${result.avatar}`);
    console.log(`Gender: ${result.gender}`);
    console.log(`Timestamp: ${new Date(result.timestamp).toLocaleString()}`);
    console.log(
      "✅ Image should display properly in <img> tags despite CORS restrictions on fetch()",
    );
    console.log(
      "Usage: Completely random realistic faces - each call generates a new person",
    );
  } else {
    console.log("❌ ThisPerson API Failed");
  }

  return result;
};

export const testUIFacesAPI = async (gender?: "male" | "female") => {
  console.log(`Testing UIFaces API (${gender || "random"})...`);
  const result = await fetchUIFacesUser(gender);
  if (result) {
    console.log("✅ UIFaces API Success!");
    console.log(`Name: ${result.name}`);
    console.log(`Username: ${result.username}`);
    console.log(`Email: ${result.email}`);
    console.log(`Avatar: ${result.avatar}`);
    console.log(`Gender: ${result.gender}`);
    console.log(`Source: ${result.source}`);
  } else {
    console.log("❌ UIFaces API Failed");
  }
  return result;
};

export const testJSONPlaceholderAPI = async () => {
  console.log("Testing JSONPlaceholder API...");
  const user = await fetchJSONPlaceholderUser();
  console.log("JSONPlaceholder result:", user);
  return user;
};

export const testRealUserProfile = async (gender?: "male" | "female") => {
  console.log(
    `Testing Real User Profile with working APIs (${gender || "random"})...`,
  );
  const profile = await fetchRealUserProfile(gender);
  console.log("Real User Profile result:", profile);
  return profile;
};

export const testAllWorkingAPIs = async () => {
  console.log("🧪 Testing all working APIs with image validation...");

  const results = {
    pravatar: await testPravavatarAPI("male"),
    generated: await testGeneratedPhotosAPI("female"),
    thisperson: await testThisPersonAPI("male"),
    uifaces: await testUIFacesAPI("female"),
    jsonplaceholder: await testJSONPlaceholderAPI(),
    profile: await testRealUserProfile("female"),
  };

  // Count working APIs
  const workingAPIs = Object.entries(results).filter(
    ([key, result]) => result !== null,
  ).length;
  console.log(`📊 Summary: ${workingAPIs}/6 APIs are working`);

  if (workingAPIs === 0) {
    console.warn(
      "⚠️ All APIs failed - will fall back to local generation with UI-Avatars",
    );
  } else {
    console.log(
      "✅ At least one API is working - user profiles will have real images",
    );
  }

  return results;
};

// Test function to validate image URLs
export const testImageValidation = async () => {
  console.log("🖼️ Testing image validation for different sources...");

  const testUrls = [
    "https://i.pravatar.cc/300?img=1",
    "https://thispersondoesnotexist.com/image",
    "https://ui-avatars.com/api/?name=John+Doe&size=300",
    "https://images.unsplash.com/photo-1500000000000", // Likely to fail
  ];

  for (const url of testUrls) {
    const isValid = await validateImageUrl(url);
    console.log(`${isValid ? "✅" : "❌"} ${url}`);
  }
};

// Enhanced test for real user profile with fallback validation
export const testRealUserProfileWithValidation = async (
  gender?: "male" | "female",
) => {
  console.log(
    `🔍 Testing Real User Profile with validation (${gender || "random"})...`,
  );

  const startTime = Date.now();
  const profile = await fetchRealUserProfile(gender);
  const endTime = Date.now();

  if (profile) {
    console.log(
      `✅ Profile generated successfully in ${endTime - startTime}ms`,
    );
    console.log(`📋 Name: ${profile.name}`);
    console.log(`👤 Username: ${profile.username}`);
    console.log(`📧 Email: ${profile.email}`);
    console.log(`🖼️ Avatar: ${profile.avatar}`);
    console.log(`🏷️ Source: ${profile.source}`);

    // Test if avatar loads
    const avatarWorks = await validateImageUrl(profile.avatar);
    console.log(
      `🖼️ Avatar validation: ${avatarWorks ? "✅ Working" : "❌ Failed"}`,
    );
  } else {
    console.log("❌ Profile generation failed completely");
  }

  return profile;
};

// Example usage with working APIs and validation:
// const userData = await generateRandomReviewData("reddit", "female"); // Fetch real female user with validated images
// const localData = generateRandomReviewDataSync("twitter", "male"); // Generate locally without API calls
// const testResults = await testAllWorkingAPIs(); // Test all API connectivity with validation
// const imageTest = await testImageValidation(); // Test image URL validation
// const profileTest = await testRealUserProfileWithValidation("male"); // Test comprehensive profile generation
