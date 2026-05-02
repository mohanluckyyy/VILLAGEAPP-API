/**
 * Test script for VillageAPI
 * Run this in your VS Code terminal using: node test-api.js
 */

const API_KEY = "ak_sd6teiasdhid49h4w4bn7c"; // Your generated key
const VILLAGE_NAME = "Koduru";             // The village you want to search for
const BASE_URL = "http://localhost:3000";   // Change this to your shared URL if testing remotely

async function testApi() {
  console.log(`Searching for village: ${VILLAGE_NAME}...`);
  
  try {
    const response = await fetch(`${BASE_URL}/api/villages?q=${VILLAGE_NAME}`, {
      method: 'GET',
      headers: {
        'x-api-key': API_KEY,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();

    if (response.ok) {
      console.log('✅ Success! Found villages:');
      console.table(data);
    } else {
      console.error('❌ Error:', data.error);
    }
  } catch (error) {
    console.error('❌ Connection failed. Is your server running?', error.message);
  }
}

testApi();
