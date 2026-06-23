import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import '@radix-ui/themes/styles.css'
import { Theme } from '@radix-ui/themes'
import ToasterProvider from './components/Toaster'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Deuglo — Employee Directory',
    description: "Manage your organization's talent and organizational structure.",
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang='en'>
            <body className={inter.className}>
                <ToasterProvider />
                <Theme accentColor='green' grayColor='slate' radius='medium'>
                    <Providers>{children}</Providers>
                </Theme>
            </body>
        </html>
    )
}
