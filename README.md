# College Alumni Portal
[![Ask DeepWiki](https://devin.ai/assets/askdeepwiki.png)](https://deepwiki.com/snax-07/college-alumni-portal)

A modern, full-stack web application designed to connect college alumni. It provides a platform for networking, mentorship, and staying in touch with the college community. The project is built with the Next.js App Router, styled with Tailwind CSS and shadcn/ui, and uses MongoDB for the database.

## Key Features

*   **Verified Alumni Profiles:** Users can create comprehensive profiles with academic background, work experience, social media links, a bio, and personal interests.
*   **Interactive User Interface:** A dynamic and engaging landing page featuring animations powered by Framer Motion.
*   **Mentorship Availability:** Alumni can specify if they are available for mentorship, creating opportunities for guidance and support within the community.
*   **Modern Component-Based UI:** The interface is built using reusable and accessible components from shadcn/ui, ensuring a clean and consistent user experience.
*   **Secure Authentication:** User sign-up and login are handled securely using NextAuth.js.

## Tech Stack

*   **Framework:** [Next.js](https://nextjs.org/) (App Router)
*   **Database:** [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
*   **Authentication:** [NextAuth.js](https://next-auth.js.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/)
*   **Animations:** [Framer Motion](https://www.framer.com/motion/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js (v20.x or later)
*   pnpm (or your preferred package manager like npm or yarn)
*   A MongoDB database instance (you can use a local installation or a cloud service like MongoDB Atlas)

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/snax-07/college-alumni-portal.git
    cd college-alumni-portal
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    ```

3.  **Set up environment variables:**
    Create a file named `.env.local` in the root directory and add the following configuration. Replace the placeholder values with your actual credentials.

    ```env
    # MongoDB Connection String
    MONGODB_URI=your_mongodb_connection_string

    # NextAuth.js Configuration
    # You can generate a secret using: openssl rand -base64 32
    NEXTAUTH_URL=http://localhost:3000
    NEXTAUTH_SECRET=your_nextauth_secret_key
    ```

4.  **Run the development server:**
    The project uses Next.js with Turbopack for faster development.
    ```bash
    pnpm dev
    ```

5.  **Open the application:**
    Open [http://localhost:3000](http://localhost:3000) in your web browser to see the result.
