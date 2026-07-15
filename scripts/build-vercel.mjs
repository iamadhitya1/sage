import { cpSync, rmSync, mkdirSync, existsSync, copyFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const deployDir = join(root, '..', 'sage-deploy') // C:\Users\adhit\sage-deploy

console.log('🌿 Building Sage for Vercel...')
console.log(`📦 Deploy target: ${deployDir}`)

// Clean deploy dir
if (existsSync(deployDir)) {
  rmSync(deployDir, { recursive: true, force: true })
  console.log('🧹 Cleaned old deploy folder')
}
mkdirSync(deployDir, { recursive: true })

// Copy dist (built frontend)
cpSync(join(root, 'dist'), join(deployDir, 'dist'), { recursive: true })
console.log('✅ Copied dist/')

// Copy api/ (serverless functions)
if (existsSync(join(root, 'api'))) {
  cpSync(join(root, 'api'), join(deployDir, 'api'), { recursive: true })
  console.log('✅ Copied api/')
}

// Copy vercel.json
copyFileSync(join(root, 'vercel.json'), join(deployDir, 'vercel.json'))
console.log('✅ Copied vercel.json')

// Generate package.json for API route dependencies
const serverPkg = {
  name: 'sage-deploy',
  version: '1.0.0',
  private: true,
  dependencies: {
    '@clerk/backend': '^3.5.0',
    '@neondatabase/serverless': '^0.10.4',
  },
}
writeFileSync(join(deployDir, 'package.json'), JSON.stringify(serverPkg, null, 2))
console.log('✅ Generated package.json')

// Copy .vercel/project.json if it exists (links to the correct Vercel project)
const vercelProjectJson = join(root, '.vercel', 'project.json')
if (existsSync(vercelProjectJson)) {
  mkdirSync(join(deployDir, '.vercel'), { recursive: true })
  copyFileSync(vercelProjectJson, join(deployDir, '.vercel', 'project.json'))
  console.log('✅ Copied .vercel/project.json')
}

console.log('')
console.log('🚀 Ready to deploy! Run:')
console.log(`   cd ${deployDir}`)
console.log('   vercel --prod')
