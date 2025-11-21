#!/usr/bin/env node

/**
 * Bounex Connector Validator
 * Validates connector manifests against the schema
 */

const fs = require('fs');
const path = require('path');

// Simple JSON Schema validator (minimal implementation)
class ConnectorValidator {
  constructor(schemaPath) {
    this.schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
  }

  validate(connectorPath) {
    const errors = [];

    try {
      // Read connector file
      const connector = JSON.parse(fs.readFileSync(connectorPath, 'utf8'));

      // Validate required fields
      const required = this.schema.required || [];
      for (const field of required) {
        if (!(field in connector) || connector[field] === null || connector[field] === '') {
          errors.push(`Missing required field: ${field}`);
        }
      }

      // Validate field types and constraints
      if (connector.slug) {
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(connector.slug)) {
          errors.push('Slug must be lowercase with hyphens only (e.g., "my-connector")');
        }
      }

      if (connector.version) {
        if (!/^\d+\.\d+\.\d+$/.test(connector.version)) {
          errors.push('Version must follow semantic versioning (e.g., "1.0.0")');
        }
      }

      if (connector.type) {
        const validTypes = ['Standard', 'Custom', 'Community', 'Enterprise'];
        if (!validTypes.includes(connector.type)) {
          errors.push(`Type must be one of: ${validTypes.join(', ')}`);
        }
      }

      if (connector.category) {
        const validCategories = [
          'CRM', 'ERP', 'Ecommerce', 'Marketing', 'Communication',
          'Storage', 'Database', 'Analytics', 'ProjectManagement',
          'HumanResources', 'Finance', 'Other'
        ];
        if (!validCategories.includes(connector.category)) {
          errors.push(`Category must be one of: ${validCategories.join(', ')}`);
        }
      }

      // Validate JSON schemas
      if (connector.configurationSchema) {
        try {
          JSON.parse(connector.configurationSchema);
        } catch (e) {
          errors.push('configurationSchema must be valid JSON');
        }
      }

      if (connector.authenticationSchema) {
        try {
          JSON.parse(connector.authenticationSchema);
        } catch (e) {
          errors.push('authenticationSchema must be valid JSON');
        }
      }

      if (connector.supportedOperations) {
        try {
          const ops = JSON.parse(connector.supportedOperations);
          if (!Array.isArray(ops)) {
            errors.push('supportedOperations must be a JSON array');
          }
        } catch (e) {
          errors.push('supportedOperations must be valid JSON array');
        }
      }

      // Validate URLs
      if (connector.iconUrl && !this.isValidUrl(connector.iconUrl)) {
        errors.push('iconUrl must be a valid URL');
      }

      if (connector.documentationUrl && !this.isValidUrl(connector.documentationUrl)) {
        errors.push('documentationUrl must be a valid URL');
      }

      // Check filename matches slug
      const filename = path.basename(connectorPath, '.json');
      if (connector.slug && filename !== connector.slug) {
        errors.push(`Filename "${filename}.json" doesn't match slug "${connector.slug}". Should be "${connector.slug}.json"`);
      }

    } catch (e) {
      errors.push(`Failed to parse JSON: ${e.message}`);
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  isValidUrl(string) {
    try {
      new URL(string);
      return true;
    } catch {
      return false;
    }
  }
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('Usage: node validate.js <connector-file.json>');
    console.log('Example: node validate.js connectors/crm/salesforce.json');
    process.exit(1);
  }

  const connectorPath = args[0];
  const schemaPath = path.join(__dirname, '..', 'connector-schema.json');

  if (!fs.existsSync(connectorPath)) {
    console.error(`❌ File not found: ${connectorPath}`);
    process.exit(1);
  }

  if (!fs.existsSync(schemaPath)) {
    console.error(`❌ Schema file not found: ${schemaPath}`);
    process.exit(1);
  }

  console.log(`🔍 Validating: ${connectorPath}`);
  console.log('');

  const validator = new ConnectorValidator(schemaPath);
  const result = validator.validate(connectorPath);

  if (result.valid) {
    console.log('✅ Validation passed!');
    console.log('');

    const connector = JSON.parse(fs.readFileSync(connectorPath, 'utf8'));
    console.log(`Name: ${connector.name}`);
    console.log(`Slug: ${connector.slug}`);
    console.log(`Version: ${connector.version}`);
    console.log(`Type: ${connector.type}`);
    console.log(`Category: ${connector.category}`);

    process.exit(0);
  } else {
    console.log('❌ Validation failed!');
    console.log('');
    console.log('Errors:');
    result.errors.forEach((error, i) => {
      console.log(`  ${i + 1}. ${error}`);
    });
    console.log('');

    process.exit(1);
  }
}

module.exports = ConnectorValidator;
