# Contributing to Bounex Connector Marketplace

Thank you for contributing to the Bounex Connector Community! This guide will help you submit high-quality connectors.

## 📋 Prerequisites

Before submitting a connector, ensure you have:

- [ ] A GitHub account
- [ ] Basic understanding of JSON and JSON Schema
- [ ] Access to the API you're creating a connector for
- [ ] API documentation or OpenAPI specification

## 🚀 Contribution Workflow

### 1. Prepare Your Connector

#### Option A: Use AI Generator (Recommended)

If you have an OpenAPI 3.0 specification:

```bash
POST https://platform.bounex.net/api/v1/platform/connectors/generate
{
  "specUrl": "https://api.example.com/openapi.json",
  "autoImport": false
}
```

This will generate a connector manifest for you!

#### Option B: Manual Creation

Copy an example from `/examples` and modify it:

```bash
cp examples/basic-rest-api.json connectors/mycategory/myconnector.json
```

### 2. Connector Manifest Requirements

Your connector JSON must include:

**Required Fields:**
- `name` - Display name (e.g., "Salesforce CRM")
- `slug` - URL-friendly identifier (e.g., "salesforce")
- `version` - Semantic version (e.g., "1.0.0")
- `type` - One of: Standard, Custom, Community, Enterprise
- `category` - Choose from: CRM, ERP, Ecommerce, Marketing, Communication, etc.

**Recommended Fields:**
- `description` - What does your connector do?
- `publisher` - Your name or organization
- `configurationSchema` - JSON Schema for configuration
- `authenticationSchema` - JSON Schema for authentication
- `supportedOperations` - List of available operations
- `documentationUrl` - Link to connector documentation
- `iconUrl` - Link to connector icon (SVG preferred)

### 3. Schema Definitions

#### Configuration Schema Example

```json
{
  "configurationSchema": "{\"type\":\"object\",\"properties\":{\"baseUrl\":{\"type\":\"string\",\"title\":\"API Base URL\"},\"timeout\":{\"type\":\"integer\",\"default\":30000}},\"required\":[\"baseUrl\"]}"
}
```

#### Authentication Schema Example

For API Key authentication:
```json
{
  "authenticationSchema": "{\"type\":\"object\",\"properties\":{\"apiKey\":{\"type\":\"string\",\"title\":\"API Key\",\"format\":\"password\"},\"headerName\":{\"type\":\"string\",\"default\":\"X-API-Key\"}},\"required\":[\"apiKey\"]}"
}
```

For OAuth 2.0:
```json
{
  "authenticationSchema": "{\"type\":\"object\",\"properties\":{\"clientId\":{\"type\":\"string\"},\"clientSecret\":{\"type\":\"string\",\"format\":\"password\"},\"authorizationUrl\":{\"type\":\"string\"},\"tokenUrl\":{\"type\":\"string\"}},\"required\":[\"clientId\",\"clientSecret\"]}"
}
```

### 4. File Placement

Place your connector in the appropriate category folder:

```
connectors/
├── crm/              # CRM systems
├── ecommerce/        # E-commerce platforms
├── finance/          # Payment & accounting
├── communication/    # Chat, email, SMS
├── marketing/        # Marketing automation
├── analytics/        # Analytics platforms
├── database/         # Database connectors
├── storage/          # Cloud storage
└── other/            # Other categories
```

File naming convention: `{slug}.json`

Example: `connectors/crm/salesforce.json`

### 5. Validation

Before submitting, validate your connector:

```bash
# Local validation with schema
npm install -g ajv-cli
ajv validate -s connector-schema.json -d connectors/crm/salesforce.json

# Or use our validation script
node scripts/validate.js connectors/crm/salesforce.json
```

### 6. Submit Pull Request

1. **Fork** the repository
2. **Create** a branch: `git checkout -b add-myconnector`
3. **Add** your connector file
4. **Commit**: `git commit -m "Add MyConnector for XYZ API"`
5. **Push**: `git push origin add-myconnector`
6. **Create Pull Request** on GitHub

### 7. PR Template

Use this template for your PR description:

```markdown
## Connector Information

- **Name**: Salesforce CRM
- **Category**: CRM
- **Version**: 1.0.0
- **Type**: Community

## Description

This connector integrates with Salesforce CRM API, providing access to:
- Lead management
- Account operations
- Opportunity tracking
- Contact synchronization

## Testing

- [ ] Schema validation passed
- [ ] Tested with real API credentials
- [ ] All operations work as expected
- [ ] Documentation is complete

## Checklist

- [x] Connector manifest is valid JSON
- [x] Follows naming conventions
- [x] Includes configuration schema
- [x] Includes authentication schema
- [x] Documentation URL provided
- [x] Icon URL provided (optional)
- [x] Tested locally
```

## ✅ Review Process

1. **Automated Checks** (GitHub Actions)
   - JSON syntax validation
   - Schema validation
   - Naming convention check
   - Duplicate detection

2. **Manual Review** (Maintainers)
   - Code quality
   - Security review
   - API documentation check
   - Testing verification

3. **Approval & Merge**
   - At least 1 maintainer approval required
   - All checks must pass
   - Connector published to marketplace

## 🔒 Security Guidelines

### Do NOT include:
- ❌ Real API keys or credentials
- ❌ Sensitive information
- ❌ Malicious code
- ❌ API endpoints with vulnerabilities

### Do include:
- ✅ Placeholder values in examples
- ✅ Security best practices
- ✅ Rate limiting information
- ✅ Required scopes/permissions

## 📝 Naming Conventions

### Connector Name
- Use official product name
- Capitalize properly
- Keep it concise

**Good**: "Salesforce", "HubSpot CRM", "Stripe Payments"
**Bad**: "salesforce api", "HUBSPOT", "stripe_connector"

### Slug
- Lowercase only
- Use hyphens for spaces
- No special characters
- Keep it short

**Good**: "salesforce", "hubspot-crm", "stripe"
**Bad**: "Salesforce_API", "hubspot.crm", "stripe_payments_v2"

## 🏷️ Categories

Choose the most appropriate category:

| Category | Examples |
|----------|----------|
| **CRM** | Salesforce, HubSpot, Pipedrive |
| **ERP** | SAP, Oracle, Microsoft Dynamics |
| **Ecommerce** | Shopify, WooCommerce, Magento |
| **Marketing** | Mailchimp, SendGrid, ActiveCampaign |
| **Communication** | Slack, Twilio, SendGrid |
| **Storage** | AWS S3, Google Drive, Dropbox |
| **Database** | MySQL, PostgreSQL, MongoDB |
| **Analytics** | Google Analytics, Mixpanel |
| **Finance** | Stripe, PayPal, QuickBooks |
| **Other** | Everything else |

## 🐛 Reporting Issues

Found a bug in an existing connector?

1. **Check existing issues** first
2. **Create a new issue** with:
   - Connector name and version
   - Expected behavior
   - Actual behavior
   - Steps to reproduce
   - API response (redact sensitive data)

## 💡 Tips for Success

1. **Start Simple**: Begin with basic CRUD operations
2. **Test Thoroughly**: Test with real API credentials
3. **Document Well**: Clear descriptions help users
4. **Follow Standards**: Use JSON Schema best practices
5. **Be Responsive**: Respond to PR feedback promptly

## 📞 Getting Help

- **Forum**: [Discussions](https://github.com/bounex/bounex-connectors/discussion)
- **Email**: connectors@bounex.com

## 🎁 Recognition

Contributors will be recognized in:
- Connector manifest (`author` field)
- README.md contributors section
- Monthly contributor highlights
- Bounex Platform credits

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for making Bounex better! 🚀**
