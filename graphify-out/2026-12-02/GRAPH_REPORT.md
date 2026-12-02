# Graph Report - fixer-backend  (2026-12-02)

## Corpus Check
- 343 files · ~188,200 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 5, .example 3, .conf 1)

## Summary
- 3456 nodes · 9391 edges · 151 communities (101 shown, 50 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 490 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `acdf41da`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- appliance.dto.ts
- BookingDocument
- VisitsService
- OpsQueueService
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- .populateBookingDetail
- Booking
- ShopSettingsService
- bookings.service.ts
- FeedbackService
- technician-schedule.ts
- users.service.ts
- leads.service.ts
- admin.module.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- @nestjs/mongoose
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- SettlementsController
- elasticsearch
- TechnicianOnboardingService
- ServicesService
- recalc-technician-earnings.ts
- CheckoutService
- JobCompletionService
- shop.module.ts
- GstBreakdownDto
- TechnicianAuthService
- TechnicianEngineService
- build-shop-api-docx.py
- scripts
- PartOrdersService
- mongoose
- elasticsearch
- compilerOptions
- email.service.ts
- steps
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- InstallationController
- SparePartsController
- technician-onboarding.controller.ts
- shop.spec.ts
- PerformanceSummaryController
- steps
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- CreatePartOrderDto
- RecordSettlementPaymentDto
- .generateInvoiceData
- constants.ts
- .getDashboardStats
- part-orders.service.ts
- scrape-product-images.ts
- WishlistController
- TechnicianDocument
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- UserDocument
- SettlementsService
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- EarningsController
- @nestjs/schedule
- app.controller.ts
- categoriesForServiceSlug
- seed.js
- ref_mongodb
- TechnicianDashboardController
- TechnicianVerificationService
- seed-performance-test-data.ts
- upload-to-cloudinary.ts
- UpdateOpsPendingWorkDto
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- SettlementStatus
- job-sheet-defaults.ts
- SparePartsService
- UpdateOrderBillDto
- OffersService
- jest
- booking.schema.ts
- technician-jobs.controller.ts
- auth.controller.ts
- fix-spare-part-unit-prices.js
- ops-settings.service.ts
- eslint.config.mjs
- check_atlas_full.js
- check_atlas_queries.js
- settlements.service.ts
- CreateBookingDto
- UpdateOpsSettingsDto
- OpsSettingsService
- nest-cli.json
- image-urls.ts
- seed-services.js
- seed-appliances.js
- Prop
- assertValidCalendarDate
- seed-admin.js
- seed-allowed-pincodes.ts
- CustomerServiceHistoryService
- fixxer-autodeploy.sh
- overrides
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- OpsController
- TechniciansService
- seed-settlement-test-data.ts
- auth.module.ts
- .bulkUpload

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 155 edges
2. `@nestjs/mongoose` - 135 edges
3. `mongoose` - 132 edges
4. `BookingsService` - 84 edges
5. `CurrentTechnician` - 62 edges
6. `AdminController` - 57 edges
7. `BookingDocument` - 55 edges
8. `Booking` - 52 edges
9. `TechniciansService` - 52 edges
10. `@nestjs/swagger` - 51 edges

## Surprising Connections (you probably didn't know these)
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `buildJobsService()` --calls--> `TechnicianJobsService`  [EXTRACTED]
  src/technician-platform/jobs/technician-activity-status.spec.ts → src/technician-platform/jobs/technician-jobs.service.ts
- `TechnicianJobsController` --references--> `RequireActiveTechnician()`  [EXTRACTED]
  src/technician-platform/jobs/technician-jobs.controller.ts → src/technician-platform/common/require-active.decorator.ts
- `JobCompletionController` --references--> `RequireActiveTechnician()`  [EXTRACTED]
  src/technician-platform/job-completion/job-completion.controller.ts → src/technician-platform/common/require-active.decorator.ts

## Import Cycles
- None detected.

## Communities (151 total, 50 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.14
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 2 - "appliance.dto.ts"
Cohesion: 0.08
Nodes (23): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesController, ApplianceResponseDto, CatalogApplianceQueryDto (+15 more)

### Community 3 - "BookingDocument"
Cohesion: 0.07
Nodes (18): mongodb-memory-server, @nestjs/testing, BookingDocument, GstService, ServiceablePincodeDocument, ServiceablePincodeSchema, ServiceablePincodesService, Service (+10 more)

### Community 4 - "VisitsService"
Cohesion: 0.11
Nodes (3): partsFromVisits(), VisitsService, WarrantiesService

### Community 5 - "OpsQueueService"
Cohesion: 0.21
Nodes (4): OpsQueueScheduler, formatAge(), OpsQueueService, OpsThresholds

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.09
Nodes (21): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, ApplianceType, ApplianceTypeDocument (+13 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (57): author, description, devDependencies, dotenv@^17.4.2, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0 (+49 more)

### Community 9 - ".populateBookingDetail"
Cohesion: 0.14
Nodes (7): BookingAuditContext, isTechOccupyingStatus(), assertNotInPast(), describeSlotClash(), isFixxerStaff(), SlotCheck, slotCheckHasClash()

### Community 10 - "Booking"
Cohesion: 0.09
Nodes (31): Booking, BookingSchema, OPS_PENDING_REASONS, OpsModule, NEXT_ACTION, OpsOverdueRow, OpsPendingReason, REASON_PRIORITY (+23 more)

### Community 12 - "ShopSettingsService"
Cohesion: 0.11
Nodes (7): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto, ShopSettingsDocument, ShopMaintenanceGuard, ShopSettingsService

### Community 13 - "bookings.service.ts"
Cohesion: 0.05
Nodes (26): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS (+18 more)

### Community 14 - "FeedbackService"
Cohesion: 0.05
Nodes (5): FeedbackFollowUpQueryDto, SubmitFeedbackDto, UpdateFeedbackFollowUpDto, FeedbackController, FeedbackService

### Community 15 - "technician-schedule.ts"
Cohesion: 0.10
Nodes (30): TERMINAL_BOOKING_STATUSES, assertValidSlot(), cascade(), formatServiceTime(), freeSlots(), holdingWindowsSorted(), holdsSlot(), isMovable() (+22 more)

### Community 16 - "users.service.ts"
Cohesion: 0.16
Nodes (7): bcrypt, @nestjs/jwt, EmailOtpService, EmailOtpSessionDocument, AuthTokens, RefreshToken, isDuplicateKey()

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "admin.module.ts"
Cohesion: 0.10
Nodes (20): @nestjs/mongoose, AdminModule, MapApplianceInput, CustomerAppliance, CustomerApplianceDocument, CustomerApplianceSchema, FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES (+12 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.11
Nodes (31): activeJobQuery(), assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob() (+23 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.06
Nodes (10): TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController, TECHNICIAN_PART_REQUEST_STATUSES (+2 more)

### Community 22 - "class-validator"
Cohesion: 0.09
Nodes (5): class-transformer, class-validator, FEEDBACK_FOLLOW_UP_STATUSES, ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES

### Community 23 - "@nestjs/swagger"
Cohesion: 0.26
Nodes (9): @nestjs/common, @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH (+1 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "@nestjs/mongoose"
Cohesion: 0.10
Nodes (29): supertest, JOB_PAYOUT_TYPES, PerformanceSummaryModule, ACTIVE_BOOKING_STATUSES, DateWindow, PerformanceSummaryGenerationStatus, COMPLETED, FAILED (+21 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, axios@^1.16.1, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4 (+29 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "ServicesService"
Cohesion: 0.14
Nodes (3): CreateServiceDto, ServiceSubCategoryDto, ServicesController

### Community 33 - "recalc-technician-earnings.ts"
Cohesion: 0.16
Nodes (21): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+13 more)

### Community 34 - "CheckoutService"
Cohesion: 0.08
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 35 - "JobCompletionService"
Cohesion: 0.14
Nodes (3): JobCompletionController, JobCompletionService, presentCompletionBooking()

### Community 36 - "shop.module.ts"
Cohesion: 0.07
Nodes (32): cartLineId(), InstallationOption, InstallationService, ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema (+24 more)

### Community 37 - "GstBreakdownDto"
Cohesion: 0.09
Nodes (21): GstController, GstBreakdownDto, GstExtractDto, GstLineDto, applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax() (+13 more)

### Community 38 - "TechnicianAuthService"
Cohesion: 0.14
Nodes (3): TechnicianAuthController, TokenService, RefreshTokenDocument

### Community 39 - "TechnicianEngineService"
Cohesion: 0.10
Nodes (7): availabilityForJobEvent(), isPreArrivalJobEvent(), TechnicianEngineService, toHttp(), buildService(), presentTechnicianBooking(), TechnicianJobsService

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.07
Nodes (28): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+20 more)

### Community 42 - "PartOrdersService"
Cohesion: 0.14
Nodes (4): isShopInvoicePosted(), isShopOrderCancellable(), PartOrdersService, PartOrder

### Community 43 - "mongoose"
Cohesion: 0.05
Nodes (41): mongoose, AppModule, AuthModule, BookingsModule, CustomerAppliancesModule, GstModule, ServiceablePincodesModule, SparePartsModule (+33 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 46 - "email.service.ts"
Cohesion: 0.09
Nodes (18): RFC-2047, @azure/communication-email@^1.1.0, @azure/communication-email, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService (+10 more)

### Community 47 - "steps"
Cohesion: 0.09
Nodes (22): env, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, NEXT_PUBLIC_API_URL (+14 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.17
Nodes (16): SEED_JSON, buildSkuIndex(), loadSeedProducts(), AcStockType, AcStockUploadItem, CloudinaryManifest, DescriptionSection, ParsedStockItem (+8 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildTechnicalDescription(), coolingBtu(), DATA_JSON, DescriptionSection, DescriptionSectionType, loadProducts() (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 52 - "CartController"
Cohesion: 0.11
Nodes (3): CartController, CartService, ShopCartDocument

### Community 54 - "SparePartsController"
Cohesion: 0.12
Nodes (3): CreateSparePartDto, SparePartsQueryDto, SparePartsController

### Community 55 - "technician-onboarding.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 56 - "shop.spec.ts"
Cohesion: 0.09
Nodes (18): AppliancesModule, AppliancesService, Appliance, ApplianceDocument, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection (+10 more)

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.08
Nodes (8): PerformanceSummaryController, PerformanceSummaryQueryDto, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate(), windowForBusinessDate()

### Community 58 - "steps"
Cohesion: 0.10
Nodes (19): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, build (+11 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.10
Nodes (14): BookingsController, AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView() (+6 more)

### Community 62 - "CreatePartOrderDto"
Cohesion: 0.08
Nodes (5): ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto, PartOrdersController

### Community 63 - "RecordSettlementPaymentDto"
Cohesion: 0.15
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 65 - "constants.ts"
Cohesion: 0.20
Nodes (8): JOB_SHEET_EDITABLE_STATUSES, JOB_STATUS_FLOW, INVENTORY_PART_COMMISSION_RATE, JOINING_FEE_AMOUNT, ONBOARDING_CALL_COST, ONBOARDING_EVENTS, PAYMENT_GATEWAY, buildJobsService()

### Community 67 - "part-orders.service.ts"
Cohesion: 0.07
Nodes (25): plainText(), sanitizeContact(), PartOrdersModule, CreatePartOrderOptions, CUSTOMER_CANCELLABLE, ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem (+17 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.25
Nodes (16): downloadImage(), extFromUrl(), IMAGE_EXT, normalizeImageUrl(), sleep(), skuImageDir(), collectRawImageUrls(), findProductUrl() (+8 more)

### Community 69 - "WishlistController"
Cohesion: 0.07
Nodes (3): SyncWishlistDto, ShopController, WishlistController

### Community 70 - "TechnicianDocument"
Cohesion: 0.08
Nodes (8): OnboardingAnalyticsService, TechnicianAuthService, OtpService, OnboardingEventDocument, OtpSession, OtpSessionDocument, OtpSessionSchema, TechnicianDocument

### Community 73 - "dotenv"
Cohesion: 0.12
Nodes (9): serviceablePincodes, dotenv, NON_OCCUPYING, images, SeedItem, seedItems, seedShopAppliances(), ShopCategory (+1 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 77 - ".update"
Cohesion: 0.14
Nodes (3): buildProfile(), TechnicianProfileController, TechnicianProfileService

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.10
Nodes (20): BillEmailService, EmailPreviewController, buildInvoicePdf(), inr(), InvoicePdfInput, partWarrantyNote(), appBase(), BookingMailInput (+12 more)

### Community 80 - "paths.ts"
Cohesion: 0.16
Nodes (22): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+14 more)

### Community 82 - "@nestjs/schedule"
Cohesion: 0.19
Nodes (4): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 84 - "categoriesForServiceSlug"
Cohesion: 0.25
Nodes (4): SlotEligibility, categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories()

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.25
Nodes (3): client, { MongoClient }, { MongoClient }

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 91 - "upload-to-cloudinary.ts"
Cohesion: 0.36
Nodes (9): isImageFile(), listImageFiles(), slugForSku(), CloudinarySkuManifest, cloudinaryFolderBase(), main(), requireEnv(), uploadFile() (+1 more)

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 96 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.33
Nodes (8): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), VISIT_CATEGORY

### Community 99 - "SparePartsService"
Cohesion: 0.09
Nodes (7): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX, SearchService, literalSearchRegex(), SparePartsService

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (13): AdminOffersController, OffersController, OffersModule, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES (+5 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking.schema.ts"
Cohesion: 0.14
Nodes (22): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+14 more)

### Community 104 - "technician-jobs.controller.ts"
Cohesion: 0.25
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 105 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 107 - "ops-settings.service.ts"
Cohesion: 0.39
Nodes (4): DEFAULT_OPS_THRESHOLDS, OPS_SETTINGS_KEY, OpsSettings, OpsSettingsDocument

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "check_atlas_full.js"
Cohesion: 0.50
Nodes (4): client, main(), { MongoClient }, windowForBusinessDate()

### Community 110 - "check_atlas_queries.js"
Cohesion: 0.50
Nodes (4): client, main(), { MongoClient }, windowForBusinessDate()

### Community 111 - "settlements.service.ts"
Cohesion: 0.15
Nodes (15): SettlementItemClaimStatus, CLAIMED, FINALIZED, RELEASED, SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING (+7 more)

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 116 - "image-urls.ts"
Cohesion: 0.60
Nodes (5): filterAndRankImageUrls(), imageContentKey(), isProductImageUrl(), isRejectedImageUrl(), upscaleMarketplaceImageUrl()

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 119 - "Prop"
Cohesion: 0.60
Nodes (3): ServicePerformanceBreakdown, ServicePerformanceMetricBreakdown, TechnicianPerformanceBreakdown

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 127 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 141 - "TechniciansService"
Cohesion: 0.07
Nodes (4): RejectApplicationDto, TechniciansController, build(), TechniciansService

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "auth.module.ts"
Cohesion: 0.14
Nodes (8): EmailOtpSession, EmailOtpSessionSchema, JwtStrategy, LocalStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 151 - ".bulkUpload"
Cohesion: 0.12
Nodes (3): csv, excelCellValue(), CreateServiceablePincodeDto

## Knowledge Gaps
- **34 isolated node(s):** `CLAIMED`, `FINALIZED`, `RELEASED`, `COMPLETED`, `FAILED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1035 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **50 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/swagger` to `BookingDocument`, `OpsQueueService`, `spare-parts.service.ts`, `package.json`, `Booking`, `ShopSettingsService`, `bookings.service.ts`, `technician-schedule.ts`, `auth.module.ts`, `users.service.ts`, `admin.module.ts`, `leads.service.ts`, `technician-engine.ts`, `admin.controller.ts`, `@nestjs/mongoose`, `dependencies`, `shop.module.ts`, `GstBreakdownDto`, `TechnicianEngineService`, `mongoose`, `email.service.ts`, `technician-onboarding.controller.ts`, `shop.spec.ts`, `constants.ts`, `part-orders.service.ts`, `TechnicianDocument`, `bill-email.service.ts`, `@nestjs/schedule`, `app.controller.ts`, `SparePartsService`, `OffersService`, `technician-jobs.controller.ts`, `auth.controller.ts`, `ops-settings.service.ts`, `settlements.service.ts`, `assertValidCalendarDate`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **What connects `CLAIMED`, `FINALIZED`, `RELEASED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.13978494623655913 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `mongoose` to `BookingDocument`, `VisitsService`, `spare-parts.service.ts`, `package.json`, `Booking`, `ShopSettingsService`, `bookings.service.ts`, `TechniciansService`, `technician-schedule.ts`, `users.service.ts`, `auth.module.ts`, `admin.module.ts`, `leads.service.ts`, `@nestjs/mongoose`, `dependencies`, `recalc-technician-earnings.ts`, `shop.module.ts`, `TechnicianEngineService`, `seed-appliances.ts`, `shop.spec.ts`, `seed-5000-parts.js`, `constants.ts`, `part-orders.service.ts`, `TechnicianDocument`, `dotenv`, `seed-spare-parts-v2.js`, `seed-spare-parts.js`, `bill-email.service.ts`, `seed.js`, `OffersService`, `booking.schema.ts`, `fix-spare-part-unit-prices.js`, `ops-settings.service.ts`, `settlements.service.ts`, `seed-services.js`, `seed-appliances.js`, `seed-admin.js`, `seed-allowed-pincodes.ts`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `AuthController` be split into smaller, more focused modules?**
  _Cohesion score 0.14616755793226383 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `admin.module.ts` to `BookingDocument`, `spare-parts.service.ts`, `package.json`, `Booking`, `ShopSettingsService`, `bookings.service.ts`, `technician-schedule.ts`, `auth.module.ts`, `users.service.ts`, `leads.service.ts`, `@nestjs/mongoose`, `dependencies`, `shop.module.ts`, `mongoose`, `shop.spec.ts`, `part-orders.service.ts`, `TechnicianDocument`, `bill-email.service.ts`, `OffersService`, `booking.schema.ts`, `ops-settings.service.ts`, `settlements.service.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `appliance.dto.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07868852459016394 - nodes in this community are weakly interconnected._