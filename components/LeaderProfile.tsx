'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Phone, Mail, Award, Users } from 'lucide-react'

interface LeaderProfileProps {
  name: string
  title: string
  image: string
  phone?: string
  email?: string
  motto?: string
  stats?: Array<{
    label: string
    value: string
    icon: React.ElementType
  }>
}

export default function LeaderProfile({
  name,
  title,
  image,
  phone,
  email,
  motto,
  stats
}: LeaderProfileProps) {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Image Section */}
            <div className="lg:col-span-1 relative">
              <div className="relative h-full min-h-[400px] lg:min-h-[500px]">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-prosperity-blue to-prosperity-green" />
                
                {/* Image */}
                <div className="relative h-full flex items-center justify-center p-8">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="relative w-full max-w-sm"
                  >
                    {/* Decorative ring */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full border-4 border-white/30"
                      style={{ padding: '10px' }}
                    />
                    
                    {/* Profile image */}
                    <div className="relative aspect-square rounded-full overflow-hidden border-8 border-white shadow-2xl">
                      <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Floating badge */}
                    {motto && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                        className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-prosperity-yellow to-prosperity-orange text-white px-6 py-2 rounded-full font-bold text-sm shadow-xl whitespace-nowrap"
                      >
                        {motto}
                      </motion.div>
                    )}
                  </motion.div>
                </div>

                {/* Decorative corner accents */}
                <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-white/50" />
                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-white/50" />
              </div>
            </div>

            {/* Profile Info Section */}
            <div className="lg:col-span-2 p-8 lg:p-12">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="space-y-6"
              >
                {/* Name and Title */}
                <div>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "80px" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="h-1.5 bg-gradient-to-r from-prosperity-blue to-prosperity-yellow rounded-full mb-4"
                  />
                  <h2 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-prosperity-blue to-prosperity-green bg-clip-text text-transparent">
                    {name}
                  </h2>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    {title}
                  </p>
                </div>

                {/* Contact Info */}
                {(phone || email) && (
                  <div className="flex flex-wrap gap-4 pt-4">
                    {phone && (
                      <motion.a
                        href={`tel:${phone}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3 bg-gradient-to-r from-prosperity-blue to-blue-600 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all"
                      >
                        <Phone className="w-5 h-5" />
                        <span>{phone}</span>
                      </motion.a>
                    )}
                    {email && (
                      <motion.a
                        href={`mailto:${email}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3 bg-gradient-to-r from-prosperity-green to-emerald-600 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all"
                      >
                        <Mail className="w-5 h-5" />
                        <span>{email}</span>
                      </motion.a>
                    )}
                  </div>
                )}

                {/* Stats Grid */}
                {stats && stats.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 pt-6">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 shadow-md hover:shadow-lg transition-all"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-gradient-to-br from-prosperity-blue to-prosperity-green rounded-lg flex items-center justify-center">
                            <stat.icon className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-3xl font-bold bg-gradient-to-r from-prosperity-blue to-prosperity-green bg-clip-text text-transparent">
                            {stat.value}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm font-medium">
                          {stat.label}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Decorative quote or description */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="mt-8 p-6 bg-gradient-to-r from-prosperity-blue/5 to-prosperity-green/5 rounded-2xl border-l-4 border-prosperity-blue"
                >
                  <p className="text-gray-700 italic leading-relaxed">
                    "Dedicated to serving the community with integrity, transparency, and commitment to democratic values."
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
