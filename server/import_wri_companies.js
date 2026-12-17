import pg from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const { Pool } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Icon mapping based on business type
const iconMap = {
  'solar': 'solar',
  'clean cooking': 'cooking',
  'energy storage': 'battery',
  'manufacturing': 'factory',
  'consultancy': 'consulting',
  'research': 'research',
  'media': 'media',
  'financing': 'finance',
  'distribution': 'distribution',
  'installation': 'installation',
  'epc': 'installation',
  'agriculture': 'agriculture',
  'water': 'water',
  'electrical': 'electrical',
  'government': 'government',
  'ngo': 'ngo',
  'university': 'university',
  'biogas': 'biogas',
  'e-mobility': 'mobility',
  'mini-grids': 'grid',
  'pure': 'pure',
  'energy efficiency': 'efficiency',
  'cross-cutting': 'crosscutting',
  'default': 'default'
};

function getIconForCompany(company) {
  const text = `${company.name} ${company.nature_of_business} ${company.technology_sectors}`.toLowerCase();
  
  // Check for specific keywords
  if (text.includes('solar') || text.includes('pv')) return 'solar';
  if (text.includes('clean cooking') || text.includes('cook')) return 'cooking';
  if (text.includes('battery') || text.includes('storage')) return 'battery';
  if (text.includes('manufacturing') || text.includes('factory')) return 'factory';
  if (text.includes('consult') || text.includes('advisory')) return 'consulting';
  if (text.includes('research') || text.includes('innovation') || text.includes('university')) return 'research';
  if (text.includes('media') || text.includes('broadcast')) return 'media';
  if (text.includes('financ') || text.includes('investment')) return 'finance';
  if (text.includes('distribut') || text.includes('supply') || text.includes('import')) return 'distribution';
  if (text.includes('install') || text.includes('epc') || text.includes('contractor')) return 'installation';
  if (text.includes('agricultur') || text.includes('farm')) return 'agriculture';
  if (text.includes('water') || text.includes('pump')) return 'water';
  if (text.includes('electric') || text.includes('electrical')) return 'electrical';
  if (text.includes('government') || text.includes('ministry')) return 'government';
  if (text.includes('ngo') || text.includes('non-profit')) return 'ngo';
  if (text.includes('biogas')) return 'biogas';
  if (text.includes('mobility') || text.includes('e-mobility') || text.includes('ev')) return 'mobility';
  if (text.includes('mini-grid') || text.includes('grid')) return 'grid';
  if (text.includes('pure') || text.includes('productive use')) return 'pure';
  if (text.includes('efficiency') || text.includes('energy efficiency')) return 'efficiency';
  if (text.includes('cross-cutting') || text.includes('multiple')) return 'crosscutting';
  
  return 'default';
}

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'kerea_listings',
  user: 'postgres',
  password: 'Planata@0609',
  ssl: false
});

async function importCompanies() {
  try {
    // Test connection
    await pool.query('SELECT 1');
    console.log('Database connection successful');
    // Read the JSON file
    const jsonPath = path.join(__dirname, '..', '..', '..', 'Downloads', 'wri_companies_final.json');
    const data = fs.readFileSync(jsonPath, 'utf8');
    const companies = JSON.parse(data);
    
    console.log(`Importing ${companies.length} companies...`);
    
    for (const company of companies) {
      const iconName = getIconForCompany(company);
      const country = 'Kenya'; // All are Kenyan based
      const technology = company.technology_sectors.split(';')[0] || 'Solar PV';
      const organisationType = 'Company'; // Default, can be refined
      const natureOfBusiness = company.nature_of_business;
      const partnershipInterest = 'Technology Transfer'; // Default
      const description = company.nature_of_business + ' - ' + company.technology_sectors;
      
      // Check if company already exists
      const existing = await pool.query('SELECT id FROM wri_businesses WHERE name = $1', [company.name]);
      
      if (existing.rows.length > 0) {
        // Update existing
        await pool.query(
          `UPDATE wri_businesses 
           SET country = $1, technology = $2, organisation_type = $3, nature_of_business = $4, 
               partnership_interest = $5, description = $6, website_url = $7, contact_email = $8, 
               contact_phone = $9, icon_name = $10, is_approved = true, updated_at = CURRENT_TIMESTAMP
           WHERE id = $11`,
          [country, technology, organisationType, natureOfBusiness, partnershipInterest, description, 
           company.website_url || '', company.email || '', company.phone || '', iconName, existing.rows[0].id]
        );
        console.log(`Updated: ${company.name}`);
      } else {
        // Insert new
        await pool.query(
          `INSERT INTO wri_businesses 
           (name, country, technology, organisation_type, nature_of_business, partnership_interest, 
            description, website_url, contact_email, contact_phone, icon_name, is_approved)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, true)`,
          [company.name, country, technology, organisationType, natureOfBusiness, partnershipInterest, 
           description, company.website_url || '', company.email || '', company.phone || '', iconName]
        );
        console.log(`Inserted: ${company.name}`);
      }
    }
    
    console.log('Import completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Import failed:', error);
    process.exit(1);
  }
}

importCompanies();
