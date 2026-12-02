# Graph Report - fixer-backend  (2026-12-02)

## Corpus Check
- 342 files · ~187,958 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 5, .example 3, .conf 1)

## Summary
- 3455 nodes · 9389 edges · 155 communities (90 shown, 65 thin omitted)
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
- bookings.service.ts
- BookingDocument
- ops.module.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- BookingsService
- technician-part-requests.service.ts
- TechniciansService
- app.module.ts
- technician-jobs.service.ts
- FeedbackController
- technician-schedule.ts
- auth.module.ts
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
- SettlementsService
- elasticsearch
- TechnicianOnboardingService
- ServicesService
- recalc-technician-earnings.ts
- CheckoutService
- JobCompletionController
- ShopProductType
- GstBreakdownDto
- TechnicianAuthService
- TechnicianEngineService
- build-shop-api-docx.py
- scripts
- PartOrdersService
- technicians.module.ts
- elasticsearch
- compilerOptions
- merge-and-seed.ts
- steps
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- InstallationController
- SparePartsController
- technician-onboarding.controller.ts
- home-data.integration.spec.ts
- PerformanceSummaryController
- steps
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- CreatePartOrderDto
- cart.service.ts
- CartService
- constants.ts
- CustomerAppliancesService
- shop.spec.ts
- scrape-product-images.ts
- WishlistController
- .constructor
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- UserDocument
- PartOrdersController
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- EarningsController
- wishlist.controller.ts
- AuthService
- BookingsController
- seed.js
- ref_mongodb
- TechnicianDashboardController
- TechnicianVerificationService
- seed-performance-test-data.ts
- part-order.schema.ts
- UpdateOpsPendingWorkDto
- AddCartItemDto
- VisitsController
- JobCompletionService
- OffersService
- job-sheet-defaults.ts
- part-orders.service.ts
- SparePartsService
- UpdateOrderBillDto
- AdminOffersController
- jest
- booking.schema.ts
- @nestjs/common
- auth.controller.ts
- fix-spare-part-unit-prices.js
- SubmitFeedbackDto
- eslint.config.mjs
- FeedbackService
- OffersController
- SettlementItemClaimStatus
- cart.schema.ts
- UpdateFeedbackFollowUpDto
- FeedbackFollowUpQueryDto
- nest-cli.json
- image-urls.ts
- seed-services.js
- seed-appliances.js
- service-performance-summary.schema.ts
- CreateCheckoutDto
- seed-admin.js
- CreateServiceDto
- CustomerServiceHistoryService
- fixxer-autodeploy.sh
- overrides
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- OpsController
- OnboardingProgressHelper
- TechniciansService
- seed-settlement-test-data.ts
- jwt.strategy.ts
- PerformanceSummaryModule
- SettlementsModule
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
- `VisitsController` --references--> `Roles()`  [EXTRACTED]
  src/visits/visits.controller.ts → src/auth/decorators/roles.decorator.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `buildJobsService()` --calls--> `TechnicianJobsService`  [EXTRACTED]
  src/technician-platform/jobs/technician-activity-status.spec.ts → src/technician-platform/jobs/technician-jobs.service.ts
- `buildService()` --calls--> `TechnicianJobsService`  [EXTRACTED]
  src/technician-platform/jobs/technician-jobs.claim.spec.ts → src/technician-platform/jobs/technician-jobs.service.ts

## Import Cycles
- None detected.

## Communities (155 total, 65 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.12
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 2 - "appliance.dto.ts"
Cohesion: 0.05
Nodes (26): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesController, AppliancesService, ApplianceResponseDto (+18 more)

### Community 3 - "bookings.service.ts"
Cohesion: 0.07
Nodes (31): Booking, BookingDocument, BookingSchema, MapApplianceInput, GstModule, GstService, ServiceablePincodeDocument, ServiceablePincodesService (+23 more)

### Community 4 - "BookingDocument"
Cohesion: 0.06
Nodes (10): assertValidCalendarDate(), isValidCalendarDate(), resolveTechnicianId(), SELF_PART_PLATFORM_FEE, JobSheetSaveBody, JobSheetService, collectPartsFromVisits(), SparePartUsageDocument (+2 more)

### Community 5 - "ops.module.ts"
Cohesion: 0.07
Nodes (21): mongoose, OpsModule, OpsQueueScheduler, formatAge(), NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService (+13 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.09
Nodes (22): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, SearchModule, ApplianceType (+14 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (57): author, description, devDependencies, dotenv@^17.4.2, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0 (+49 more)

### Community 9 - "BookingsService"
Cohesion: 0.08
Nodes (9): BookingAuditContext, BookingChangeEventInput, buildChangeEvent(), BookingsService, getServiceNow(), isTechOccupyingStatus(), isFixxerStaff(), slotCheckHasClash() (+1 more)

### Community 10 - "technician-part-requests.service.ts"
Cohesion: 0.13
Nodes (16): mongodb-memory-server, PartInventoryTransactionDocument, SparePartUsageSchema, TechnicianPartRequest, TechnicianPartRequestSchema, TechnicianPartRequestStatus, Visit, VisitDocument (+8 more)

### Community 12 - "app.module.ts"
Cohesion: 0.05
Nodes (23): AppController, AppService, AppliancesModule, AuthModule, BookingsModule, CustomerAppliancesModule, LeadsModule, OffersModule (+15 more)

### Community 13 - "technician-jobs.service.ts"
Cohesion: 0.09
Nodes (13): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS, assertAssignmentAccepted(), technicianIdQuery() (+5 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.08
Nodes (33): BookingSlotShiftScheduler, assertNotInPast(), assertValidSlot(), cascade(), describeSlotClash(), formatServiceTime(), freeSlots(), holdingWindowsSorted() (+25 more)

### Community 16 - "auth.module.ts"
Cohesion: 0.06
Nodes (17): bcrypt, @nestjs/jwt, EmailOtpService, QuickLoginRateLimitGuard, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema, JwtStrategy (+9 more)

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (15): CreateLeadDto, LeadsController, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus, CONTACTED (+7 more)

### Community 18 - "admin.module.ts"
Cohesion: 0.11
Nodes (19): AdminModule, CustomerAppliance, CustomerApplianceDocument, CustomerApplianceSchema, FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument (+11 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.17
Nodes (21): assertAssignableTechnician(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanClaimJob(), assertCanEditJobSheet(), assertCanMarkArrival(), assertJobStatusTransition() (+13 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.05
Nodes (10): TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController, TECHNICIAN_PART_REQUEST_STATUSES (+2 more)

### Community 22 - "class-validator"
Cohesion: 0.15
Nodes (5): class-transformer@^0.5.1, class-transformer, class-validator, FEEDBACK_FOLLOW_UP_STATUSES, UpdateOpsSettingsDto

### Community 23 - "@nestjs/swagger"
Cohesion: 0.21
Nodes (10): @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, BookingAddressDto, CreateBookingDto (+2 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (27): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+19 more)

### Community 25 - "@nestjs/mongoose"
Cohesion: 0.08
Nodes (42): @nestjs/mongoose, @nestjs/testing, supertest, JOB_PAYOUT_TYPES, ACTIVE_BOOKING_STATUSES, DateWindow, ServicePerformanceSummaryDocument, ServicePerformanceSummarySchema (+34 more)

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, axios@^1.16.1, bcrypt@^6.0.0, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4, google-auth-library@^11.1.0 (+29 more)

### Community 29 - "SettlementsService"
Cohesion: 0.06
Nodes (16): @nestjs/schedule@^6.1.3, @nestjs/schedule, SettlementScheduler, SettlementsController, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+8 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 33 - "recalc-technician-earnings.ts"
Cohesion: 0.15
Nodes (22): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+14 more)

### Community 36 - "ShopProductType"
Cohesion: 0.16
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 37 - "GstBreakdownDto"
Cohesion: 0.09
Nodes (21): GstController, GstBreakdownDto, GstExtractDto, GstLineDto, applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax() (+13 more)

### Community 39 - "TechnicianEngineService"
Cohesion: 0.12
Nodes (9): assertCanAcceptAssignment(), assertCanRejectAssignment(), jobEventForStatusStep(), TechnicianEngineService, toHttp(), AvailabilityStatus, TechnicianJobEvent, TechnicianJobStatus (+1 more)

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.07
Nodes (28): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+20 more)

### Community 42 - "PartOrdersService"
Cohesion: 0.12
Nodes (3): isShopOrderCancellable(), PartOrdersService, PartOrder

### Community 43 - "technicians.module.ts"
Cohesion: 0.09
Nodes (10): OnboardingAnalyticsService, OnboardingCall, OnboardingCallDocument, OnboardingCallSchema, OnboardingEvent, OnboardingEventDocument, VerificationDocument, VerificationDocumentSchema (+2 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 46 - "merge-and-seed.ts"
Cohesion: 0.22
Nodes (14): getArg(), getArgNumber(), parseArgs(), applyImagesToSections(), main(), mergeManifestIntoSeed(), runSeed(), SECTION_TYPES_WITH_IMAGE (+6 more)

### Community 47 - "steps"
Cohesion: 0.09
Nodes (22): env, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, NEXT_PUBLIC_API_URL (+14 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.17
Nodes (18): SEED_JSON, buildSkuIndex(), loadSeedProducts(), slugForSku(), AcStockType, AcStockUploadFile, AcStockUploadItem, CloudinaryManifest (+10 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildTechnicalDescription(), coolingBtu(), DATA_JSON, DescriptionSection, DescriptionSectionType, loadProducts() (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.14
Nodes (18): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), DEFAULT_MIN_GALLERY_BYTES (+10 more)

### Community 54 - "SparePartsController"
Cohesion: 0.13
Nodes (3): CreateSparePartDto, SparePartsQueryDto, SparePartsController

### Community 55 - "technician-onboarding.controller.ts"
Cohesion: 0.18
Nodes (6): JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 56 - "home-data.integration.spec.ts"
Cohesion: 0.21
Nodes (9): OfferInput, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience, OfferDocument, OfferSchema, OfferTheme (+1 more)

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.07
Nodes (9): PerformanceSummaryController, PerformanceSummaryQueryDto, PerformanceSummaryScheduler, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate() (+1 more)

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
Cohesion: 0.11
Nodes (27): AssignSlotInput, SLOT_END_MINUTES, sealCode(), AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone (+19 more)

### Community 62 - "CreatePartOrderDto"
Cohesion: 0.13
Nodes (6): plainText(), sanitizeContact(), ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "cart.service.ts"
Cohesion: 0.21
Nodes (15): cartLineId(), InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES (+7 more)

### Community 65 - "constants.ts"
Cohesion: 0.15
Nodes (11): ASSIGNMENT_STATUSES, AssignmentStatus, AVAILABILITY_STATUSES, JOB_SHEET_EDITABLE_STATUSES, JOB_STATUS_FLOW, JobSheetEditableStatus, JOINING_FEE_AMOUNT, ONBOARDING_CALL_COST (+3 more)

### Community 67 - "shop.spec.ts"
Cohesion: 0.08
Nodes (31): Appliance, ApplianceDocument, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec (+23 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.20
Nodes (18): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), skuImageDir() (+10 more)

### Community 73 - "dotenv"
Cohesion: 0.22
Nodes (3): serviceablePincodes, dotenv, NON_OCCUPYING

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 77 - ".update"
Cohesion: 0.11
Nodes (3): buildProfile(), TechnicianProfileController, TechnicianProfileService

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.05
Nodes (38): RFC-2047, @azure/communication-email@^1.1.0, @azure/communication-email, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService (+30 more)

### Community 80 - "paths.ts"
Cohesion: 0.18
Nodes (16): ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON, VERIFY_REPORT_JSON, filterBySku(), loadStockUpload() (+8 more)

### Community 82 - "wishlist.controller.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 91 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 98 - "part-orders.service.ts"
Cohesion: 0.13
Nodes (5): ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES, ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema

### Community 99 - "SparePartsService"
Cohesion: 0.07
Nodes (4): AdminService, SearchService, literalSearchRegex(), SparePartsService

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking.schema.ts"
Cohesion: 0.14
Nodes (22): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+14 more)

### Community 104 - "@nestjs/common"
Cohesion: 0.12
Nodes (15): @nestjs/common, @nestjs/elasticsearch, paymentWebhookSecret(), webhookSecretMatches(), PARTS_INDEX, CurrentUser, OnboardingStatusResponse, RequireActiveTechnician() (+7 more)

### Community 105 - "auth.controller.ts"
Cohesion: 0.40
Nodes (7): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 111 - "SettlementItemClaimStatus"
Cohesion: 0.50
Nodes (4): SettlementItemClaimStatus, CLAIMED, FINALIZED, RELEASED

### Community 112 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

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

### Community 119 - "service-performance-summary.schema.ts"
Cohesion: 0.21
Nodes (11): PerformanceSummaryGenerationStatus, COMPLETED, FAILED, PREPARING, ServicePerformanceBreakdown, ServicePerformanceBreakdownSchema, ServicePerformanceMetricBreakdown, ServicePerformanceMetricBreakdownSchema (+3 more)

### Community 121 - "CreateCheckoutDto"
Cohesion: 0.29
Nodes (3): CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 127 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 141 - "TechniciansService"
Cohesion: 0.09
Nodes (3): RejectApplicationDto, build(), TechniciansService

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "jwt.strategy.ts"
Cohesion: 0.33
Nodes (5): AppModule, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 151 - ".bulkUpload"
Cohesion: 0.12
Nodes (3): csv, excelCellValue(), CreateServiceablePincodeDto

## Knowledge Gaps
- **34 isolated node(s):** `CLAIMED`, `FINALIZED`, `RELEASED`, `FAILED`, `NOT_INITIATED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1035 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **65 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `appliance.dto.ts`, `bookings.service.ts`, `BookingDocument`, `ops.module.ts`, `spare-parts.service.ts`, `package.json`, `technician-part-requests.service.ts`, `app.module.ts`, `technician-jobs.service.ts`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `admin.module.ts`, `technician-engine.ts`, `@nestjs/swagger`, `admin.controller.ts`, `@nestjs/mongoose`, `dependencies`, `SettlementsService`, `ShopProductType`, `GstBreakdownDto`, `TechnicianEngineService`, `technicians.module.ts`, `home-data.integration.spec.ts`, `PerformanceSummaryController`, `customer-booking.helpers.ts`, `cart.service.ts`, `constants.ts`, `shop.spec.ts`, `bill-email.service.ts`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **What connects `CLAIMED`, `FINALIZED`, `RELEASED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `ops.module.ts` to `appliance.dto.ts`, `bookings.service.ts`, `BookingDocument`, `spare-parts.service.ts`, `package.json`, `technician-part-requests.service.ts`, `app.module.ts`, `technician-jobs.service.ts`, `TechniciansService`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `admin.module.ts`, `@nestjs/mongoose`, `dependencies`, `recalc-technician-earnings.ts`, `ShopProductType`, `TechnicianEngineService`, `technicians.module.ts`, `seed-appliances.ts`, `home-data.integration.spec.ts`, `seed-5000-parts.js`, `customer-booking.helpers.ts`, `cart.service.ts`, `constants.ts`, `shop.spec.ts`, `dotenv`, `seed-spare-parts-v2.js`, `seed-spare-parts.js`, `bill-email.service.ts`, `seed.js`, `part-order.schema.ts`, `part-orders.service.ts`, `booking.schema.ts`, `@nestjs/common`, `fix-spare-part-unit-prices.js`, `cart.schema.ts`, `seed-services.js`, `seed-appliances.js`, `service-performance-summary.schema.ts`, `seed-admin.js`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `appliance.dto.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05143638850889193 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `appliance.dto.ts`, `bookings.service.ts`, `BookingDocument`, `ops.module.ts`, `spare-parts.service.ts`, `package.json`, `technician-part-requests.service.ts`, `app.module.ts`, `technician-jobs.service.ts`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `admin.module.ts`, `dependencies`, `ShopProductType`, `technicians.module.ts`, `home-data.integration.spec.ts`, `customer-booking.helpers.ts`, `cart.service.ts`, `shop.spec.ts`, `bill-email.service.ts`, `part-order.schema.ts`, `part-orders.service.ts`, `booking.schema.ts`, `@nestjs/common`, `cart.schema.ts`, `service-performance-summary.schema.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0669772859638905 - nodes in this community are weakly interconnected._