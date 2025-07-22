 'use client'
 import { Badge } from "@/components/ui/badge"
import {motion} from 'framer-motion'
import { Button } from "@/components/ui/button"
import {ArrowRight} from 'lucide-react'
import Image from 'next/image'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
const navigation = [
  { name: 'Product', href: '/login' },
  { name: 'Features', href: '#' },
  { name: 'Marketplace', href: '#' },
  { name: 'Company', href: '#' },
]
export default function Home() {
  return (
    <div className="flex  flex-col">
      <header className ='sticky top-0 z-10 p-4 w-full backdrop-blur-lg'>
        <div className='flex gap-2 justify-start font-bold items-center'>
          <div className='bg-white p-1.5 px-3.5 rounded-full font-2xl font-bold'>
            C
          </div>
          <div className="text-white">COCSIT</div>
        </div> 
      </header> 



      <main>
        <section className="flex flex-col items-center py-20 bg-black">
            <div className="flex flex-col justify-center items-center px-4">
                <motion.div 
                initial = {{opacity : 0 , y : 20}}
                animate = {{opacity : 1 , y :20}}
                transition={{ duration : 2}}
                  className="text-center mb-18"
                >
                  <Badge className="mb-4 rounded-full px-4 py-1.5 text-sm font-medium" variant="secondary">
                Now Available
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-white bg-gradient-to-r from-foreground to-foreground/70">
                Streamline Your Business Operations
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                The comprehensive platform that empowers teams to collaborate efficiently, automate workflows, and
                achieve outstanding results. Transform your business processes today.
              </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                     <Button size="lg" className="rounded-full h-12 px-8 text-base">
                  Start Free Trial
                  <ArrowRight className="ml-2 size-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full h-12 px-8 text-white text-base bg-transparent"
                  // href="/demo"
                >
                  Book a Demo
                </Button>
                </div>
                </motion.div>

                <motion.div 
                initial = {{opacity : 0 , y : 30}}
                animate= {{opacity : 1 , y : 0}}
                transition={{duration : 2}}>

                   <div className="rounded-xl overflow-hidden shadow-2xl border border-border/40 bg-gradient-to-b from-background to-muted/20">
                <Image
                  src="https://images.ctfassets.net/fevtq3bap7tj/t89uGNZc7y083baSCpG24/f1f280f0ba69ff6040878984b435f5cb/Saas-dashboard_.svg"
                  width={1400}
                  height={800}
                  alt="WorkFlow Pro dashboard"
                  className="w-full h-auto"
                  priority
                />
                <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-black/10 dark:ring-white/10"></div>
              </div>
                </motion.div>
                
              </div>
        </section>


        <section>
          <motion.div 
          initial = {{opacity : 0 , z : -90 , y : 30}}
          animate = {{ opacity : 1 , z : 0 , y : 0}}
          transition={{duration : 2}}>
                <div className="flex flex-col gap-2 justify-center items-center">
                  <div className=" text-center">
                    <Badge variant="secondary">Features</Badge>
                    <h1>Everything you need to succeed</h1>
                    <p>Our comprehensive platform provide all the mentors and,
                      all that things that you need.
                    </p>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                       <Card className="h-full overflow-hidden border-border/40 bg-gradient-to-b from-background to-muted/10 backdrop-blur transition-all hover:shadow-md">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="size-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary mb-4">
                        🎓
                      </div>
                      <h3 className="text-xl font-bold mb-2">Verified Alumni Profiles</h3>
                      <p className="text-muted-foreground">Each user creates a comprehensive profile that includes their academic background, work experience, social links, bio, and areas of interest. Verification through official college records ensures authenticity.</p>
                    </CardContent>
                  </Card>
                       <Card className="h-full overflow-hidden border-border/40 bg-gradient-to-b from-background to-muted/10 backdrop-blur transition-all hover:shadow-md">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="size-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary mb-4">
                        🎓
                      </div>
                      <h3 className="text-xl font-bold mb-2">Verified Alumni Profiles</h3>
                      <p className="text-muted-foreground">Each user creates a comprehensive profile that includes their academic background, work experience, social links, bio, and areas of interest. Verification through official college records ensures authenticity.</p>
                    </CardContent>
                  </Card>
                       <Card className="h-full overflow-hidden border-border/40 bg-gradient-to-b from-background to-muted/10 backdrop-blur transition-all hover:shadow-md">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="size-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary mb-4">
                        🎓
                      </div>
                      <h3 className="text-xl font-bold mb-2">Verified Alumni Profiles</h3>
                      <p className="text-muted-foreground">Each user creates a comprehensive profile that includes their academic background, work experience, social links, bio, and areas of interest. Verification through official college records ensures authenticity.</p>
                    </CardContent>
                  </Card>
                       <Card className="h-full overflow-hidden border-border/40 bg-gradient-to-b from-background to-muted/10 backdrop-blur transition-all hover:shadow-md">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="size-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary mb-4">
                        🎓
                      </div>
                      <h3 className="text-xl font-bold mb-2">Verified Alumni Profiles</h3>
                      <p className="text-muted-foreground">Each user creates a comprehensive profile that includes their academic background, work experience, social links, bio, and areas of interest. Verification through official college records ensures authenticity.</p>
                    </CardContent>
                  </Card>
                       <Card className="h-full overflow-hidden border-border/40 bg-gradient-to-b from-background to-muted/10 backdrop-blur transition-all hover:shadow-md">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="size-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary mb-4">
                        🎓
                      </div>
                      <h3 className="text-xl font-bold mb-2">Verified Alumni Profiles</h3>
                      <p className="text-muted-foreground">Each user creates a comprehensive profile that includes their academic background, work experience, social links, bio, and areas of interest. Verification through official college records ensures authenticity.</p>
                    </CardContent>
                  </Card>
                       <Card className="h-full overflow-hidden border-border/40 bg-gradient-to-b from-background to-muted/10 backdrop-blur transition-all hover:shadow-md">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="size-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary mb-4">
                        🎓
                      </div>
                      <h3 className="text-xl font-bold mb-2">Verified Alumni Profiles</h3>
                      <p className="text-muted-foreground">Each user creates a comprehensive profile that includes their academic background, work experience, social links, bio, and areas of interest. Verification through official college records ensures authenticity.</p>
                    </CardContent>
                  </Card>
                  </div>
                </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
