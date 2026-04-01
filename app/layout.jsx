


import { Amiri } from 'next/font/google'; 
 

const montserrat = Amiri({ 
 subsets: ['latin'], 
 weight: ['400', '700'],
 variable: '--font-T', 
}); 
 
export default function RootLayout({ children }) { 
 return ( 
   <html lang="es"> 
     <body className={montserrat.className}> 
       {children} 
     </body> 
   </html> 
 ); 
} 

export const metadata = {
  title: "Ricky and Jhonda",
  description: "Hecho por mi :D",
};

// Copie la fuente de la documentacion (perdon x2)