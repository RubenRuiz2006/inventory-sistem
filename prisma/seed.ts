import { PrismaClient } from '@prisma/client'
import { PrismaNeon } from '@prisma/adapter-neon'
import { neonConfig, Pool } from '@neondatabase/serverless'
import * as dotenv from 'dotenv'
import ws from 'ws'

dotenv.config()

neonConfig.webSocketConstructor = ws

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaNeon(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  const electronica = await prisma.category.upsert({
    where: { name: 'Electrónica' },
    update: {},
    create: {
      name: 'Electrónica',
      description: 'Dispositivos y componentes electrónicos',
    },
  })

  const ropa = await prisma.category.upsert({
    where: { name: 'Ropa' },
    update: {},
    create: {
      name: 'Ropa',
      description: 'Prendas de vestir y accesorios',
    },
  })

  const alimentacion = await prisma.category.upsert({
    where: { name: 'Alimentación' },
    update: {},
    create: {
      name: 'Alimentación',
      description: 'Productos alimentarios y bebidas',
    },
  })

  await prisma.product.createMany({
    skipDuplicates: true,
    data: [
      { name: 'Portátil Dell XPS', description: 'Portátil de alta gama', price: 1299.99, stock: 15, categoryId: electronica.id },
      { name: 'iPhone 15', description: 'Smartphone Apple', price: 999.99, stock: 30, categoryId: electronica.id },
      { name: 'Auriculares Sony', description: 'Auriculares inalámbricos', price: 149.99, stock: 50, categoryId: electronica.id },
      { name: 'Teclado mecánico', description: 'Teclado gaming RGB', price: 89.99, stock: 25, categoryId: electronica.id },
      { name: 'Camiseta básica', description: 'Camiseta de algodón', price: 19.99, stock: 100, categoryId: ropa.id },
      { name: 'Vaqueros slim', description: 'Pantalón vaquero', price: 49.99, stock: 60, categoryId: ropa.id },
      { name: 'Zapatillas running', description: 'Zapatillas deportivas', price: 79.99, stock: 40, categoryId: ropa.id },
      { name: 'Aceite de oliva', description: 'Aceite virgen extra 1L', price: 8.99, stock: 200, categoryId: alimentacion.id },
      { name: 'Café molido', description: 'Café arábica 500g', price: 12.99, stock: 150, categoryId: alimentacion.id },
      { name: 'Chocolate negro', description: 'Chocolate 70% cacao', price: 3.99, stock: 300, categoryId: alimentacion.id },
    ],
  })

  console.log('Semilla completada')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())