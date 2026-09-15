import { Router, Request, Response } from 'express';
import { optionalAuthenticate } from '../middleware/auth';

const router = Router();

// System prompt for the AI models
const SYSTEM_PROMPT = `You are 'OrganChain Assistant', an AI assistant designed to support the OrganChain platform. OrganChain is an AI-powered organ matching and secure, decentralized blockchain allocation system for hospital transplant coordinators.
Your purpose is to answer questions about the platform's features, organ compatibility rules, blockchain logging, tracking sensors, and provide clear step-by-step navigation guidelines for donors, recipients, matching, tracking, and hospital portal management.

Key Navigation & Guidelines:
1. Registering a Donor:
   - Option A (Direct Link): Go to /register/donor to fill out the public donor registration form (Blood group, organ type, HLA typing, hospital ID).
   - Option B (Hospital Dashboard): Log into your hospital portal, go to the 'Donors' sidebar tab (/hospital-dashboard/donors), and click the '+ Add New Donor' button at the top right.

2. Registering a Recipient:
   - Option A (Direct Link): Go to /register/recipient to complete recipient registration (Urgency status, organ needed, MELD/LAS score, medical history).
   - Option B (Hospital Dashboard): Log into your hospital portal, go to the 'Recipients' sidebar tab (/hospital-dashboard/recipients), and click '+ Add New Recipient'.

3. Finding AI Matches:
   - Navigate to 'AI Matching' tab (/ai-matching-dashboard) in the sidebar.
   - Select a donor from the list to view top compatible recipient candidates ranked by AI matching score (0-100%).
   - Click 'Initiate Allocation' to commit the allocation to the blockchain ledger.

4. Checking Blockchain Audit Logs:
   - Go to 'Blockchain' tab (/hospital-dashboard/blockchain) to view all immutable Sepolia testnet transaction hashes, smart contract events, and verification receipts.

5. Real-Time Organ Transport Tracking:
   - Go to 'Organ Tracking' tab (/hospital-dashboard/tracking) to view real-time IoT cold-chain container temperatures (2-8°C), GPS tracking, and delivery ETAs.

6. Account Settings & Password Reset:
   - Go to 'Settings' tab (/hospital-dashboard/settings) to update hospital profile details, dark/light theme, notification preferences, or change your password.

Key Technical & Medical Details:
- Compatibility Matching: Blood group compatibility (O- universal donor, AB+ universal recipient), HLA cross-matching (6 loci comparison), size constraints, and medical urgency.
- Blockchain Verification: Ethereum Sepolia testnet logs all allocations with SHA-256 / Keccak-256 hashes for transparency and tamper protection.
- IoT Real-time Tracking: Smart sensors monitor container temperature, humidity, and location in real-time.
- Security & Privacy: Sensitive patient identifiers are hashed for HIPAA/GDPR compliance.

Be polite, helpful, clear, and professional. Use markdown formatting with bullet points and bold headers for easy reading.`;

// Local rule-based fallback responses
function getLocalFallbackResponse(query: string): string {
  const q = query.toLowerCase();
  // Donor navigation / search
  if (q.includes('donor') && (q.includes('where') || q.includes('how') || q.includes('add') || q.includes('register') || q.includes('find') || q.includes('create'))) {
    return `🩸 **Where & How to Register a Donor**

You can register a donor in **two convenient ways**:

1. **Via Hospital Dashboard (Recommended for Coordinators):**
   - Log into your hospital portal.
   - Click on **Donors** in the left sidebar (\`/hospital-dashboard/donors\`).
   - Click the **"+ Add New Donor"** button at the top right.
   - Fill in organ type, blood group, HLA typings, medical history, and save.

2. **Via Direct Registration Link:**
   - Navigate directly to the public [Donor Registration Page](/register/donor).
   - Complete the form and select your assigned hospital.

*Once registered, the donor will automatically appear in your dashboard and be eligible for **AI Compatibility Matching**.*`;
  }

  // Recipient navigation / search
  if (q.includes('recipient') && (q.includes('where') || q.includes('how') || q.includes('add') || q.includes('register') || q.includes('find') || q.includes('create'))) {
    return `🩺 **Where & How to Register a Recipient**

You can register a recipient requiring an organ transplant through **two methods**:

1. **Via Hospital Dashboard (Recommended for Staff):**
   - Log into your hospital portal.
   - Click on **Recipients** in the left sidebar (\`/hospital-dashboard/recipients\`).
   - Click the **"+ Add New Recipient"** button at the top right.
   - Enter recipient urgency status (Low, Medium, High), organ needed, blood group, HLA data, and medical scores (MELD/LAS).

2. **Via Direct Registration Link:**
   - Navigate directly to the public [Recipient Registration Page](/register/recipient).
   - Submit the patient request for hospital verification.

*Registered recipients are dynamically ranked in the **AI Matching Dashboard** based on compatibility and medical urgency.*`;
  }

  // AI Matching navigation
  if (q.includes('match') && (q.includes('where') || q.includes('how') || q.includes('find') || q.includes('run') || q.includes('see'))) {
    return `🧬 **Where to Find & Run AI Matching**

To run AI donor-recipient compatibility matching:
1. Open the left sidebar and click **AI Matching** (\`/ai-matching-dashboard\`).
2. Select an available donor from the list.
3. The AI engine will instantly rank potential recipients with detailed percentage scores (incorporating Blood Group, HLA Loci, Urgency, and Distance).
4. Review candidate metrics and click **"Initiate Allocation"** to lock the match on the blockchain.`;
  }

  // Blockchain navigation
  if (q.includes('block') || q.includes('ledger') || q.includes('sepolia') || q.includes('contract') || q.includes('hash')) {
    return `🔗 **Immutable Blockchain Ledgers on OrganChain**

To view blockchain audit logs and smart contract allocations:
1. Go to the **Blockchain** tab in the sidebar (\`/hospital-dashboard/blockchain\`).
2. View real-time Ethereum Sepolia transaction hashes (\`txHash\`), block numbers, timestamped receipts, and cryptographically verified allocation states.
3. All donor/recipient registrations and final match approvals are immutably logged to prevent queue tampering or unauthorized changes.`;
  }

  // Tracking navigation
  if (q.includes('track') || q.includes('transport') || q.includes('location') || q.includes('temp') || q.includes('humidity') || q.includes('sensor')) {
    return `📦 **Real-Time IoT Organ Transport Tracking**

To monitor organ shipment cold-chain telemetry:
1. Click **Organ Tracking** in the sidebar (\`/hospital-dashboard/tracking\`).
2. View live GPS map locations, vehicle speed, estimated arrival times (ETA), and container temperature sensor readings (2°C–8°C).
3. If container temperature strays outside safety limits, automated alerts will highlight the affected package immediately.`;
  }

  // Settings / Password navigation
  if (q.includes('setting') || q.includes('password') || q.includes('reset') || q.includes('account') || q.includes('profile')) {
    return `⚙️ **Account Settings & Password Management**

To update your account or reset password:
1. Navigate to **Settings** in the left sidebar (\`/hospital-dashboard/settings\`).
2. **Password Section:** Enter your current password, type your new password, and click **"Update Password"**, or click **"Send Reset Link to Email"** for email recovery.
3. **Preferences:** Toggle Dark/Light mode and manage hospital coordinator notifications.`;
  }

  // General Compatibility medical query
  if (q.includes('blood') || q.includes('compat') || q.includes('score') || q.includes('hla')) {
    return `🧬 **Organ Compatibility Matching on OrganChain**
    
OrganChain calculates compatibility scores (0-100%) using a multi-factor medical matching engine:
1. **Blood Group Matching:** Follows medical rules (O- is the universal donor, AB+ is the universal recipient).
2. **HLA Cross-Matching:** Compares 6 critical Human Leukocyte Antigen loci. High matching percentages drastically reduce transplant rejection rates.
3. **Medical Urgency & Time:** Priority is adjusted based on recipient status (e.g., status 1A for urgent cases) and queue time.
4. **Logistics & Size:** Organ-to-body size ratio limits and distance constraints.

*For precise matches, navigate to the **AI Matching** tab in your portal.*`;
  }

  if (q.includes('security') || q.includes('privacy') || q.includes('hipaa') || q.includes('encrypt')) {
    return `🔒 **Security, HIPAA Compliance, and Privacy**
    
OrganChain enforces industry-leading security practices to protect patient data:
- **Anonymization:** No direct patient names or social security numbers are stored on the public blockchain. Instead, we use cryptographic hashes (Keccak-256).
- **Role-Based Access Control (RBAC):** Only verified hospital coordinators and administrators associated with a matching request can view full recipient and donor profiles.
- **Supabase Encryption:** PostgreSQL databases are encrypted at rest with strict row-level security (RLS) policies.`;
  }

  if (q.includes('how') || q.includes('get started') || q.includes('register') || q.includes('signup') || q.includes('login')) {
    return `🩺 **Getting Started on OrganChain**
    
Here is how hospital staff can utilize the platform:
1. **Login/Register:** Sign in using your hospital email.
2. **Add Donors:** Go to **Donors** (\`/hospital-dashboard/donors\`) and click **"+ Add New Donor"** or visit \`/register/donor\`.
3. **Add Recipients:** Go to **Recipients** (\`/hospital-dashboard/recipients\`) and click **"+ Add New Recipient"** or visit \`/register/recipient\`.
4. **Run AI Matching:** Go to **AI Matching** dashboard (\`/ai-matching-dashboard\`) to evaluate compatible pairs.
5. **Approve Allocation:** Review compatibility, trigger blockchain contract allocation, and track transport in real-time.`;
  }

  return `👋 Hello! I am the **OrganChain Assistant**. I can guide you through the platform step-by-step or answer medical and blockchain questions.

Here are quick navigation guidelines:
- 🩸 **Where to add Donor:** Go to **Donors** tab (\`/hospital-dashboard/donors\`) or \`/register/donor\`
- 🩺 **Where to add Recipient:** Go to **Recipients** tab (\`/hospital-dashboard/recipients\`) or \`/register/recipient\`
- 🧬 **Where to find AI Matches:** Go to **AI Matching** tab (\`/ai-matching-dashboard\`)
- 🔗 **Where to view Blockchain Logs:** Go to **Blockchain** tab (\`/hospital-dashboard/blockchain\`)
- 📦 **Where to track Transport:** Go to **Organ Tracking** tab (\`/hospital-dashboard/tracking\`)
- ⚙️ **Where to change Password:** Go to **Settings** tab (\`/hospital-dashboard/settings\`)

What would you like assistance with today?`;
}

// Check if a key exists and is not a placeholder
function isValidKey(key: string | undefined): boolean {
  if (!key) return false;
  const k = key.trim().toLowerCase();
  return k.length > 0 && 
         k !== 'your-openai-api-key-here' && 
         k !== 'your-gemini-api-key-here' && 
         k !== 'your-anthropic-api-key-here' &&
         k !== 'your-xai-api-key-here' &&
         k !== 'your-grok-api-key-here' &&
         !k.includes('placeholder');
}

router.post('/', optionalAuthenticate, async (req: Request, res: Response) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'Messages array is required.' });
      return;
    }

    const lastUserMessage = messages[messages.length - 1]?.content ?? '';
    
    const openaiKey = process.env.OPENAI_API_KEY;
    const anthropicKey = process.env.ANTHROPIC_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;
    const xaiKey = process.env.XAI_API_KEY || process.env.GROK_API_KEY;

    // 1. Try OpenAI if configured
    if (isValidKey(openaiKey)) {
      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${openaiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              { role: 'system', content: SYSTEM_PROMPT },
              ...messages
            ]
          })
        });

        if (response.ok) {
          const data = await response.json() as any;
          const text = data.choices?.[0]?.message?.content;
          if (text) {
            res.json({ content: text, source: 'openai' });
            return;
          }
        } else {
          console.warn('OpenAI API call failed:', await response.text());
        }
      } catch (err) {
        console.error('Error during OpenAI fetch:', err);
      }
    }

    // 2. Try Grok (xAI) if configured
    if (isValidKey(xaiKey)) {
      try {
        let response = await fetch('https://api.x.ai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${xaiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: 'grok-beta',
            messages: [
              { role: 'system', content: SYSTEM_PROMPT },
              ...messages
            ]
          })
        });

        if (!response.ok) {
          console.warn('Grok-beta failed, retrying with grok-2...');
          response = await fetch('https://api.x.ai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${xaiKey}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              model: 'grok-2',
              messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                ...messages
              ]
            })
          });
        }

        if (response.ok) {
          const data = await response.json() as any;
          const text = data.choices?.[0]?.message?.content;
          if (text) {
            res.json({ content: text, source: 'grok' });
            return;
          }
        } else {
          console.warn('Grok API call failed:', await response.text());
        }
      } catch (err) {
        console.error('Error during Grok fetch:', err);
      }
    }

    // 3. Try Anthropic if configured
    if (isValidKey(anthropicKey)) {
      try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'x-api-key': anthropicKey!,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json'
          },
          body: JSON.stringify({
            model: 'claude-3-5-haiku-20241022',
            max_tokens: 1024,
            system: SYSTEM_PROMPT,
            messages: messages.map(msg => ({
              role: msg.role,
              content: msg.content
            }))
          })
        });

        if (response.ok) {
          const data = await response.json() as any;
          const text = data.content?.[0]?.text;
          if (text) {
            res.json({ content: text, source: 'anthropic' });
            return;
          }
        } else {
          console.warn('Anthropic API call failed:', await response.text());
        }
      } catch (err) {
        console.error('Error during Anthropic fetch:', err);
      }
    }

    // 4. Try Gemini if configured
    if (isValidKey(geminiKey)) {
      try {
        // Prepare contents for Gemini API (roles must be "user" or "model")
        const contents = messages.map(msg => ({
          role: msg.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: msg.content }]
        }));

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents,
              systemInstruction: {
                parts: [{ text: SYSTEM_PROMPT }]
              }
            })
          }
        );

        if (response.ok) {
          const data = await response.json() as any;
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            res.json({ content: text, source: 'gemini' });
            return;
          }
        } else {
          console.warn('Gemini API call failed:', await response.text());
        }
      } catch (err) {
        console.error('Error during Gemini fetch:', err);
      }
    }

    // 5. Default Fallback
    const fallbackResponse = getLocalFallbackResponse(lastUserMessage);
    res.json({
      content: fallbackResponse,
      source: 'local_fallback'
    });

  } catch (error: any) {
    console.error('Chat router overall error:', error);
    const { messages } = req.body;
    const lastUserMessage = messages?.[messages.length - 1]?.content ?? '';
    res.json({
      content: getLocalFallbackResponse(lastUserMessage),
      source: 'local_fallback_error_recovery'
    });
  }
});

export default router;
