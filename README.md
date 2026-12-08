# Retail Snow Packs

The catalog at **https://jar-ry.github.io/**: illustrative retail apps on Snowflake, on synthetic data. Each pack is its own repository with a hosted example, a build guide, and a one-worksheet `sql/setup.sql`.

| Pack | Role | Try it | Repository |
|---|---|---|---|
| Category Performance & Supplier Negotiation | Category Manager | [Hosted example](https://jar-ry.github.io/sfguide-supplier-negotiation-prep/try/) | [sfguide-supplier-negotiation-prep](https://github.com/jar-ry/sfguide-supplier-negotiation-prep) |
| Supply Chain: Stockout Recovery & Supplier DIFOT | Supply Chain Planner | [Hosted example](https://jar-ry.github.io/sfguide-stockout-recovery/try/) | [sfguide-stockout-recovery](https://github.com/jar-ry/sfguide-stockout-recovery) |
| Campaign & CRM: Ideas to Measured Lift | Campaign Manager | [Hosted example](https://jar-ry.github.io/sfguide-campaign-lift/try/) | [sfguide-campaign-lift](https://github.com/jar-ry/sfguide-campaign-lift) |
| Customer Sentiment Health: NPS Root Cause | NPS Analyst | [Hosted example](https://jar-ry.github.io/sfguide-customer-sentiment-health/try/) | [sfguide-customer-sentiment-health](https://github.com/jar-ry/sfguide-customer-sentiment-health) |

## Adding a pack

Add an entry to [`packs.json`](packs.json) and its screenshots under `assets/packs/`. The page (`index.html`, `app.js`) renders from that file; there is no build step.

## Previously at this address

Jarry Chen's personal website moved to the archived repository [jar-ry/jarry-website](https://github.com/jar-ry/jarry-website).

## License

Apache 2.0; see [LICENSE](LICENSE). Illustrative examples, not official Snowflake software and not supported by Snowflake Support.
