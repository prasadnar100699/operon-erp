# ELTEE DMCC ERP SYSTEM
## Module-Wise Breakdown (Business Function Guide)

---

## MODULE 1: DASHBOARD & HOME
**Purpose:** Your business command center. See what matters most.

### What You See:
- **Sales Summary:** Total sales this month/quarter in your currency
- **Purchase Summary:** Total purchased and what's pending
- **Money Owed To You:** Invoices where customers haven't paid yet
- **Money You Owe:** Supplier invoices pending payment
- **Pending Approvals:** Items waiting for your decision (3-4 approvals you need to action)
- **Recent Activities:** Last 10 transactions to spot issues quickly
- **Notifications:** Urgent items needing immediate attention

### Who Uses It:
- Owners/CEOs (overview of entire business)
- Finance Managers (cash position)
- Business Managers (performance at a glance)

### Business Value:
- Start your day knowing exactly where the business stands
- Spot bottlenecks (too many pending approvals?)
- Catch payment delays before they become problems
- Make informed decisions with real numbers

---

## MODULE 2: MASTER DATA SETUP
**Purpose:** Build the foundation of your system. These are reference tables you set up once and use repeatedly.

### Components:

#### **A. ACCOUNT MASTER**
**What:** Your vendor/supplier/customer database

**Setup Includes:**
- Company/Person name
- Address, contact person, phone, email
- Bank account details (for payments)
- Tax ID/GST registration
- Credit limit (if any)
- Account type (Supplier, Buyer, Customer, etc.)
- Terms and conditions they need to follow

**Usage:**
- Select account when creating quotation or purchase order
- Auto-fills address, tax ID, payment details
- Saves time, ensures accuracy

#### **B. PRODUCT MASTER**
**What:** Your inventory of products you buy and sell

**Setup Includes:**
- Product name and code
- Category (e.g., "Textiles," "Electronics")
- Unit of measurement (kg, piece, liter, box, etc.)
- Description for customers
- Packaging details
- Whether it needs special handling

**Usage:**
- Select products when creating quotations or POs
- Track what sells most
- Calculate pricing without manual lookup

#### **C. BANK MASTER**
**What:** All bank accounts used for transactions

**Setup Includes:**
- Bank name and branch
- Account number
- Account type (Current, Saving)
- IFSC code (for bank transfers)
- Account holder name
- Currency of account

**Usage:**
- Select bank when recording payments
- Track payments by bank for reconciliation
- Prevent paying from wrong account

#### **D. COUNTRY & PORT MASTER**
**What:** Global database of destinations and shipping points

**Setup Includes:**
- 229+ pre-loaded countries
- States/provinces
- Cities
- Major shipping ports with their codes
- Port facilities information

**Usage:**
- Select destination country when creating shipment
- Choose loading/unloading ports
- Auto-validate port names avoid confusion
- Required for export documentation

#### **E. PAYMENT TERMS MASTER**
**What:** Standard payment conditions

**Examples:**
- "Net 30" (payment due 30 days after invoice)
- "Advance" (50% now, 50% on delivery)
- "On Credit" (pay later as mutually agreed)
- "Against Delivery" (pay when goods arrive)

**Usage:**
- Select payment term when creating quotation
- Auto-calculates payment due dates
- Ensures consistency across all deals

#### **F. DESIGNATION & DEPARTMENT MASTER**
**What:** Your organizational structure

**Setup Includes:**
- Designations (Manager, Executive, Supervisor, etc.)
- Departments (Sales, Purchase, Finance, etc.)
- Reporting hierarchy

**Usage:**
- Assign employees to departments
- Route approvals to right person
- Control access by department

#### **G. INCOTERMS MASTER**
**What:** International Commercial Terms (who pays for shipping/insurance)

**9 Standard Terms Supported:**
- **EXW** (Ex Works) - You deliver at your location; buyer pays all
- **FOB** (Free On Board) - You handle loading; buyer pays from then on
- **CIF** (Cost, Insurance, Freight) - You pay for shipment and insurance
- **DDP** (Delivered Duty Paid) - You deliver to destination, pay everything
- (Plus 5 more international standards)

**Usage:**
- Select terms when creating quotation to clarify responsibilities
- Ensures no confusion about who pays what
- Auto-documented in contracts

#### **H. SEQUENCE MASTER**
**What:** Document numbering rules

**Setup Includes:**
- Quotation numbering (QT-001, QT-002, etc.)
- Invoice numbering (INV-001, INV-002, etc.)
- Purchase order numbering (PO-001, PO-002, etc.)
- Whether to restart numbering each year
- Prefix and format

**Usage:**
- System auto-generates professional document numbers
- Ensures no duplicate numbers
- Maintains legal documentation standards

---

## MODULE 3: SALES MANAGEMENT
**Purpose:** Manage quotations, invoices, and customer relationships

### Components:

#### **A. SALES PIPELINE (Leads)**
**Process:**
```
1. New Lead Created (prospect identified)
   ↓
2. Lead Tracking (follow-ups logged)
   ↓
3. Quotation Sent (Pro Forma Invoice)
   ↓
4. Customer Agreement (terms finalized)
   ↓
5. Tax Invoice Generated (final billing)
   ↓
6. Payment Received (cash in)
   ↓
7. Shipment Delivered (order complete)
```

**Lead Master Details:**
- Customer name and location
- Product interested in
- Quantity required
- Expected budget
- Lead source (how you met them)
- Follow-up date and notes
- Current status (prospect, qualified, won, lost, etc.)

**Benefits:**
- Track potential business pipeline
- Never miss a follow-up
- See which leads convert to sales
- Measure sales team effectiveness

#### **B. PRO FORMA INVOICE (QUOTATION)**
**Purpose:** Professional quotation sent to customers for approval before shipment

**Contains:**
- Company letterhead
- Customer details
- Product list with quantities and price
- Subtotal, taxes, and final amount
- Payment terms (when they need to pay)
- Delivery terms (when goods ship)
- Terms and conditions
- Validity period (how long does this quote stand)

**Workflow:**
1. Sales person creates quotation
2. Route to Manager for review
3. Manager reviews for competitive pricing
4. Route to Director for approval (if high value)
5. Director approves → sent to customer
6. Customer agrees → converted to actual invoice

**Benefits:**
- Professional appearance (branded quotes)
- Clear communication with customers
- Approval trail prevents unauthorized quotes
- Easy to follow up with customers

#### **C. SALES SHIPMENT TRACKING**
**Purpose:** Track goods from your warehouse to customer's location

**Details to Maintain:**
- What products being shipped
- Quantity and packaging
- Which port goods leave from
- Which port goods arrive at
- Insurance details
- Expected delivery date
- Actual delivery confirmation

**Documents Uploaded:**
- Bill of Lading (proof goods handed to ship)
- Certificate of Origin (proves where goods made)
- Packing List (detailed list of items shipped)
- Commercial Invoice (for customs clearance)

**Benefits:**
- Customer can track their order
- Internal team knows what's where
- Proof of delivery for payment collection
- Complete documentation trail

#### **D. PAYMENT FROM CUSTOMERS**
**Process:**
1. Invoice issued → payment due date set
2. Customer makes payment
3. You record payment in system
4. If partial payment → system tracks outstanding balance
5. When paid fully → invoice marked complete

**Tracking:**
- Date payment received
- Amount received
- Which bank account received it
- Any reference number from customer

**Benefits:**
- Know exactly who owes you money
- Never miss payment follow-ups
- Automatically identify bad debts
- Forecast cash position accurately

#### **E. CUSTOMER MANAGEMENT**
**Database Maintained:**
- All customer details (history)
- Products they previously bought
- Specific requirements (packaging, delivery point, etc.)
- Communication preferences
- Special terms for VIP customers
- Credit limits if any

**Benefits:**
- Quick quotations (pre-filled customer data)
- Personalized service (remember requirements)
- Identify repeat customers
- Analyze customer profitability

---

## MODULE 4: PURCHASE MANAGEMENT
**Purpose:** Buy from suppliers efficiently, track payments, manage relationships

### Components:

#### **A. SUPPLIER DATABASE**
**Maintained For Each Supplier:**
- Company name and location
- Multiple contact persons if needed
- Primary and secondary bank accounts
- Tax ID/GST registration
- Credit terms offered by them
- Quality rating (performance history)
- Special notes about them

**Benefits:**
- Quick reference when ordering
- Spot reliable suppliers
- Historical comparison of suppliers
- Better supplier management

#### **B. PURCHASE ORDER (PO) CREATION**
**Purpose:** Formal request to buy from supplier

**Contains:**
- Supplier name and address
- What you want to buy (product and quantity)
- Price per unit and total
- Delivery address and date
- Payment terms (when you'll pay)
- Terms and conditions

**Workflow:**
1. Create draft PO
2. Send for Manager review (checks pricing/supplier)
3. Send for Director approval (budget check)
4. Approval → auto-sent to supplier
5. Supplier confirms → PO becomes binding

**Benefits:**
- Formal record of commitment
- Approval prevents unauthorized purchases
- Clear communication with supplier
- Legal protection for both parties

#### **C. MULTI-STAGE PAYMENTS**
**How It Works:**
- **Advance Payment:** You pay 30-50% when PO approved (before shipment)
- **Progress Payment:** Pay additional 20-30% when goods at port
- **Final Payment:** Pay remaining 20-40% after receiving goods

**Benefits:**
- Better cash flow management
- Reduces supplier risk
- Flexes payment capability
- Each payment tracked separately

#### **D. PURCHASE SHIPMENT TRACKING**
**For Incoming Goods:**
- Track which port goods leaving from (supplier's side)
- Which port goods arriving at (your side)
- Insurance details
- Expected arrival date
- Actual receipt confirmation
- Quality inspection notes

**Documents Tracked:**
- Supplier invoice
- Bill of Lading
- Packing list
- Certificates (quality, origin, etc.)
- Insurance document

**Benefits:**
- Know when goods arriving
- Prepare warehouse
- Receive goods properly verified
- Complete documentation maintained

#### **E. PAYMENT TRACKING**
**Each Payment Recorded With:**
- Amount paid
- Date paid
- Payment method (bank transfer, check, etc.)
- Which bank account used
- Reference number
- Against which PO/INV

**Benefits:**
- Automatic reconciliation with bank
- Proof of payment
- Clear payment history with supplier
- Tax documentation

---

## MODULE 5: FINANCE & ACCOUNTING
**Purpose:** Complete visibility into money - what you have, what's owed, what you owe

### Components:

#### **A. ACCOUNTS RECEIVABLE (Money Owed TO You)**
**Shows:**
- Every unpaid invoice
- How many days outstanding
- Customer name
- Original amount and due date
- Payment expected

**Automatic Reports:**
- Invoices due in next 7 days (call these customers)
- Invoices overdue (follow-up needed)
- Customers with largest outstanding (priority collection)
- Estimated bad debts (unlikely to pay)

**Benefits:**
- Proactive cash management
- Prevent bad debts
- Identify profitable customers
- Better credit decisions

#### **B. ACCOUNTS PAYABLE (Money YOU Owe)**
**Shows:**
- Every unpaid supplier invoice
- Due date
- Supplier name
- Amount owed
- Days until due

**Automatic Reports:**
- Payments due in next 7 days (prepare cash)
- Overdue payments (supplier might stop supply)
- Payment schedule (monthly cash needs)
- Top suppliers by outstanding amount

**Benefits:**
- Never miss payment deadlines
- Maintain supplier relationships
- Forecast cash needed
- Optimize payment timing

#### **C. CASH POSITION (Liquidity)**
**Real-Time Dashboard Shows:**
- Cash on hand on today
- Expected cash coming in (from customers)
- Expected cash going out (to suppliers)
- Net cash position for next 30/60/90 days

**Benefits:**
- Know if you have cash for payroll
- Plan large purchases
- Avoid overdraft situations
- Investor-ready reporting

#### **D. EXPENSE MANAGEMENT**
**Process:**
1. Staff member enters expense
2. Attach receipt/proof
3. Route to manager for approval
4. Manager verifies and approves
5. Reimbursement processed

**Tracking:**
- Date of expense
- Amount
- Category (office, travel, shipping, etc.)
- Employee submitting
- Status (pending, approved, paid)

**Reports:**
- Expenses by category
- Expenses by employee
- Monthly expense trends
- Budget vs. actual

#### **E. MULTI-CURRENCY MANAGEMENT**
**Handles:**
- Transactions in any currency (229+ supported)
- Auto-conversion to home currency
- Exchange rate tracking
- Forex gain/loss calculation
- Reporting in multiple currencies

**Benefits:**
- Simplifies international business
- Accurate reporting
- Tax compliance for forex
- Easy currency comparison

#### **F. TAX COMPLIANCE**
**For GST (India):**
- Auto-calculate GST on sales
- Track GST paid on purchases
- Generate GST reports
- Monthly/quarterly GST returns

**Benefits:**
- Automatic compliance
- No manual tax calculations
- Error-free filings
- Easy audit trail

---

## MODULE 6: REPORTS & REPORTING
**Purpose:** Convert transaction data into actionable business insights

### Built-In Reports:

#### **Sales Analysis**
- Sales by customer (who buys most)
- Sales by product (what sells most)
- Sales by period (trends)
- Customer profitability
- Forecast vs. actual

#### **Purchase Analysis**
- Purchases by supplier
- Purchases by product category
- Cost trends
- Supplier performance rating
- Quality metrics (defect rates if tracked)

#### **Shipment Reports**
- On-time delivery rate
- Transit time averages
- Cost per shipment
- Insurance claims
- Delay analysis

#### **Financial Reports**
- Income vs. Expense
- Profit & Loss statement
- Balance sheet
- Cash flow statement
- Receivables aging
- Payables aging

#### **Performance Metrics**
- Sales team performance (by person)
- Approval efficiency (how quick approvals)
- Payment collection rate
- On-time payment to suppliers
- Inventory turnover

**Benefits:**
- Make data-driven decisions
- Spot trends early
- Identify underperforming areas
- Investor-ready financials

---

## MODULE 7: APPROVALS & WORKFLOWS
**Purpose:** Ensure right people authorize right decisions

### How It Works:
1. **Set Permission Levels:**
   - Accounts Manager approves POs up to $10,000
   - Director approves $10,000 to $100,000
   - CEO approves above $100,000

2. **System Routes Automatically:**
   - PO created → amount checked
   - If under $10K → to Accounts Manager
   - If $10K-$100K → to Director
   - If over $100K → to CEO

3. **Notification & Action:**
   - Person notified (email alert)
   - Reviews in system (can see details)
   - Approves or rejects with comments
   - System auto-notifies submitter

4. **Complete Trail:**
   - Who approved
   - When approved
   - Any notes from approver
   - Rejection history (if any)

**Benefits:**
- Control spending
- Legal compliance (approval trail)
- Prevent unauthorized commitments
- Quick decision-making
- Accountability and transparency

---

## MODULE 8: SECURITY & ACCESS CONTROL
**Purpose:** Each person sees only what they need to, protect confidential data

### How It Works:
- **Admin:** Can see and do everything
- **Sales Manager:** Can see only sales, create quotations, but can't modify purchase orders
- **Finance Manager:** Can see only financial data (receivables, payables, expenses)
- **Operations Manager:** Can see shipments and inventory
- **Accountant:** Comes after approvals, only records the financial impact

### Benefits:
- Confidential data stays confidential
- Prevent accidental / intentional misuse
- Compliance with data privacy laws
- Team members see simplified interface (only their work)
- Audit trail shows who accessed what

---

## QUICK MODULE SUMMARY

| Module | Main Purpose | Key Users |
|--------|-------------|-----------|
| **Dashboard** | See business health instantly | Owners, Managers |
| **Master Data** | Set up reference information | Admin, Managers |
| **Sales** | Manage quotations, invoices, customers | Sales Team |
| **Purchase** | Buy from suppliers, manage POs | Procurement Team |
| **Shipment** | Track movement of goods | Operations Team |
| **Finance** | Track money (in & out) | Finance, Accounting |
| **Reports** | Analyze business performance | Management, Owners |
| **Approvals** | Control who decides what | All (as applicable) |
| **Access Control** | Security and confidentiality | Admin |

---

## HOW MODULES WORK TOGETHER

### Example: From Sale to Payment

```
1. SALES Module: Create Pro Forma Invoice for customer
   ↓
2. APPROVALS: Route to manager for review
   ↓
3. MASTER DATA: Auto-fill customer bank details from Account Master
   ↓
4. SHIPMENT: Track goods movement
   ↓
5. FINANCE: Recognize revenue when goods shipped
   ↓
6. REPORTS: Track payment status in receivables report
   ↓
7. FINANCE: Record payment when received
   ↓
8. REPORTS: Update sales metrics, profit & loss
```

---

## CUSTOMIZATION OPTIONS

While above structure works for most businesses, the system can be customized:
- Add new approval levels
- Modify shipment document types
- Create custom reports for your business
- Add fields specific to your industry
- Change workflow sequences
- Create custom roles

---

