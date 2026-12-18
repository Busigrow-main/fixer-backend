# Graph Report - fixer-backend  (2026-12-18)

## Corpus Check
- 367 files · ~216,819 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3607 nodes · 9885 edges · 193 communities (96 shown, 97 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 501 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e03a8839`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- OnboardingAnalyticsService
- UpdateOpsPendingWorkDto
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- booking.schema.ts
- TechniciansService
- appliance.dto.ts
- BookingsService
- FeedbackController
- technician-schedule.ts
- UsersService
- leads.service.ts
- SettlementsService
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- performance-summary.service.spec.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- appliance.schema.ts
- elasticsearch
- TechnicianOnboardingService
- home-data.integration.spec.ts
- PartOrdersService
- CreateCheckoutDto
- JobCompletionService
- Prop
- GstService
- TechnicianAuthController
- ErpController
- build-shop-api-docx.py
- scripts
- @nestjs/common
- elasticsearch
- compilerOptions
- AuthService
- checkout.service.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- SparePartsController
- technician-jobs.controller.ts
- cart.schema.ts
- PerformanceSummaryController
- CasePromiseController
- scripts/seed-appliances.js
- seed-5000-parts.js
- fixxer-code.ts
- create-part-order.dto.ts
- SparePartsService
- JobSheetService
- steps
- EarningsService
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- booking.schema.ts
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- TechnicianAdminService
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- settlement.ts
- PartOrdersController
- app.controller.ts
- TechnicianEngineService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- admin.service.ts
- ServicesService
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- case-promise.dto.ts
- job-sheet-defaults.ts
- CreateShopPartHelpDto
- @nestjs/mongoose
- UpdateOrderBillDto
- AdminOffersController
- jest
- AppliancesService
- .update
- fix-spare-part-unit-prices.js
- admin.module.ts
- eslint.config.mjs
- OtpService
- part-order.schema.ts
- .update
- EmailOtpService
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EmailPreviewController
- categoriesForServiceSlug
- seed-admin.js
- InstallationController
- fixxer-autodeploy.sh
- booking-change-history.ts
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- OffersService
- quality-checks.sh
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- SearchService
- TechnicianVerificationService
- OffersController
- merge-and-seed.ts
- CreateServiceablePincodeDto
- wishlist.dto.ts
- TechniciansService
- part-orders.service.ts
- bookings.controller.ts
- SubmitFeedbackDto
- FeedbackService
- .bulkUpload
- shop-part-help.service.spec.ts
- serviceable-pincodes.module.ts
- UpdateFeedbackFollowUpDto
- QuickLoginRateLimitGuard
- seed-allowed-pincodes.ts
- technician-onboarding.controller.ts
- FeedbackFollowUpQueryDto

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 163 edges
2. `mongoose` - 142 edges
3. `@nestjs/mongoose` - 141 edges
4. `BookingsService` - 89 edges
5. `CurrentTechnician` - 62 edges
6. `BookingDocument` - 60 edges
7. `Booking` - 58 edges
8. `AdminController` - 57 edges
9. `Roles()` - 55 edges
10. `TechniciansService` - 53 edges

## Surprising Connections (you probably didn't know these)
- `presentCompletionBooking()` --calls--> `omitTechnicianForbiddenBookingFields()`  [EXTRACTED]
  src/technician-platform/job-completion/job-completion.service.ts → src/bookings/booking-change-history.ts
- `presentCompletionBooking()` --calls--> `stripFixxerCodeSecrets()`  [EXTRACTED]
  src/technician-platform/job-completion/job-completion.service.ts → src/bookings/fixxer-code.ts
- `computeTechnicianSettlement()` --calls--> `extractInclusiveTax()`  [EXTRACTED]
  src/technician-platform/settlement.ts → src/gst/gst.engine.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (193 total, 97 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.14
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 3 - "bookings.service.ts"
Cohesion: 0.08
Nodes (31): mongodb-memory-server, @nestjs/testing, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES, Booking (+23 more)

### Community 5 - "UpdateOpsPendingWorkDto"
Cohesion: 0.06
Nodes (5): UpdateOpsPendingWorkDto, OpsController, formatAge(), OpsSettingsService, OpsThresholds

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.10
Nodes (20): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY, ApplianceType (+12 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.07
Nodes (3): QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.04
Nodes (61): author, description, devDependencies, dotenv@^17.4.2, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0 (+53 more)

### Community 10 - "booking.schema.ts"
Cohesion: 0.07
Nodes (26): mongoose, SparePartSchema, resolveTechnicianId(), JobSheetSaveBody, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument, PartInventoryTransactionSchema (+18 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.22
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 13 - "BookingsService"
Cohesion: 0.11
Nodes (4): BookingAuditContext, BookingsService, getServiceNow(), isTechOccupyingStatus()

### Community 15 - "technician-schedule.ts"
Cohesion: 0.08
Nodes (34): assertValidSlot(), cascade(), describeSlotClash(), formatServiceTime(), freeSlots(), holdingWindowsSorted(), holdsSlot(), isFixxerStaff() (+26 more)

### Community 16 - "UsersService"
Cohesion: 0.16
Nodes (4): TokenService, UserDocument, isDuplicateKey(), UsersService

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "SettlementsService"
Cohesion: 0.05
Nodes (26): @nestjs/schedule@^6.1.3, @nestjs/schedule, SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED (+18 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.09
Nodes (32): activeJobQuery(), assertAssignableTechnician(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanEditJobSheet(), assertCanMarkArrival(), assertJobStatusTransition() (+24 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.06
Nodes (10): TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController, TECHNICIAN_PART_REQUEST_STATUSES (+2 more)

### Community 22 - "class-validator"
Cohesion: 0.14
Nodes (5): class-transformer@^0.5.1, class-transformer, class-validator, FEEDBACK_FOLLOW_UP_STATUSES, UpdateOpsSettingsDto

### Community 23 - "@nestjs/swagger"
Cohesion: 0.17
Nodes (11): @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, BRANCH_SCOPE_KEY, BranchScopedRequest, BranchScopeGuard (+3 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.11
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "performance-summary.service.spec.ts"
Cohesion: 0.07
Nodes (46): supertest, PerformanceSummaryScheduler, ACTIVE_BOOKING_STATUSES, DateWindow, PerformanceSummaryService, PerformanceSummaryGenerationStatus, COMPLETED, FAILED (+38 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.06
Nodes (36): dependencies, axios@^1.16.1, bcrypt@^6.0.0, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4, google-auth-library@^11.1.0 (+28 more)

### Community 29 - "appliance.schema.ts"
Cohesion: 0.09
Nodes (21): Appliance, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec, Highlight (+13 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 31 - "TechnicianOnboardingService"
Cohesion: 0.10
Nodes (3): OnboardingProgressHelper, TechnicianOnboardingController, TechnicianOnboardingService

### Community 32 - "home-data.integration.spec.ts"
Cohesion: 0.18
Nodes (10): OffersModule, OfferInput, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience, OfferDocument, OfferSchema (+2 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.12
Nodes (5): isShopInvoicePosted(), isShopOrderCancellable(), PartOrdersService, PartOrder, PartOrderDocument

### Community 34 - "CreateCheckoutDto"
Cohesion: 0.08
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 35 - "JobCompletionService"
Cohesion: 0.14
Nodes (3): JobCompletionController, JobCompletionService, presentCompletionBooking()

### Community 36 - "Prop"
Cohesion: 0.28
Nodes (11): AdditionalCharge, AddressData, BookingChangeHistoryEntry, GpsLocation, InvoiceData, InvoiceLineSnapshot, JobCompletionData, JobDetails (+3 more)

### Community 37 - "GstService"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 39 - "ErpController"
Cohesion: 0.14
Nodes (3): branchFilter(), ErpController, ErpService

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "@nestjs/common"
Cohesion: 0.07
Nodes (20): bcrypt, @nestjs/common, @nestjs/jwt, AppModule, AuthModule, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema (+12 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 47 - "checkout.service.ts"
Cohesion: 0.16
Nodes (12): InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, parseOfferDiscount() (+4 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.16
Nodes (19): SEED_JSON, skuImageDir(), buildSkuIndex(), loadSeedProducts(), slugForSku(), AcStockType, AcStockUploadFile, AcStockUploadItem (+11 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildHighlights(), buildProduct(), buildTechnicalDescription(), calcPrice(), coolingBtu(), DATA_JSON (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.14
Nodes (19): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+11 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.15
Nodes (9): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, money(), paiseToRupees(), ShopProductType (+1 more)

### Community 54 - "SparePartsController"
Cohesion: 0.14
Nodes (3): CategoryTreeDocument, ModelDocument, SparePartsController

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.33
Nodes (4): CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 56 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.08
Nodes (7): PerformanceSummaryController, PerformanceSummaryQueryDto, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), previousBusinessDate(), windowForBusinessDate()

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "fixxer-code.ts"
Cohesion: 0.06
Nodes (28): JwtStrategy, BookingsController, sealCode(), AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone (+20 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.20
Nodes (3): ApplianceOrderItemDto, ContactDataDto, OrderItemDto

### Community 63 - "SparePartsService"
Cohesion: 0.14
Nodes (6): ApplianceDocument, GstService, PartOrderSchema, SparePart, SparePartDocument, SparePartsService

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.08
Nodes (10): AppliancesModule, SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopWishlistSchema, ShopController, ShopMaintenanceGuard (+2 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.16
Nodes (22): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), filterAndRankImageUrls() (+14 more)

### Community 70 - "booking.schema.ts"
Cohesion: 0.07
Nodes (27): AdditionalChargeSchema, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntrySchema, GpsLocationSchema, InvoiceDataSchema, InvoiceLineSnapshotSchema, JobCompletionDataSchema (+19 more)

### Community 71 - "NotificationsController"
Cohesion: 0.13
Nodes (3): NotificationReadDto, NotificationsController, NotificationsService

### Community 73 - "dotenv"
Cohesion: 0.12
Nodes (8): serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry(), NON_OCCUPYING

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.23
Nodes (18): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+10 more)

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.06
Nodes (37): RFC-2047, @azure/communication-email@^1.1.0, @azure/communication-email, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService (+29 more)

### Community 80 - "paths.ts"
Cohesion: 0.17
Nodes (22): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, PIPELINE_ROOT, STOCK_UPLOAD_JSON, VERIFY_REPORT_JSON (+14 more)

### Community 81 - "settlement.ts"
Cohesion: 0.14
Nodes (22): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+14 more)

### Community 84 - "TechnicianEngineService"
Cohesion: 0.08
Nodes (17): assertAssignmentAccepted(), assertCanAcceptAssignment(), assertCanClaimJob(), assertCanRejectAssignment(), availabilityForJobEvent(), isPreArrivalJobEvent(), jobEventForStatusStep(), TechnicianEngineService (+9 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 87 - "TechnicianDashboardController"
Cohesion: 0.19
Nodes (3): technicianIdQuery(), TechnicianDashboardController, TechnicianDashboardService

### Community 89 - "auth.controller.ts"
Cohesion: 0.47
Nodes (7): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 93 - "AddCartItemDto"
Cohesion: 0.25
Nodes (4): cartLineId(), AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 96 - "case-promise.dto.ts"
Cohesion: 0.21
Nodes (11): CasePromiseQueryDto, CreateCasePromiseDto, UpdateCasePromiseDto, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES, CasePromise, CasePromiseDocument, CasePromiseSchema (+3 more)

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 99 - "@nestjs/mongoose"
Cohesion: 0.06
Nodes (31): @nestjs/mongoose, LIVE_JOB_STATUSES, OnboardingStatusResponse, PerformanceSummaryModule, AllowedPincode, AllowedPincodeDocument, AllowedPincodeSchema, Notification (+23 more)

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 104 - "AppliancesService"
Cohesion: 0.15
Nodes (7): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesService, ApplianceResponseDto

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 107 - "admin.module.ts"
Cohesion: 0.09
Nodes (18): AdminModule, BookingsModule, CustomerAppliance, CustomerApplianceDocument, CustomerApplianceSchema, FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp (+10 more)

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 112 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 121 - "categoriesForServiceSlug"
Cohesion: 0.23
Nodes (4): SlotEligibility, categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories()

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 127 - "booking-change-history.ts"
Cohesion: 0.11
Nodes (10): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS (+2 more)

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "SearchService"
Cohesion: 0.13
Nodes (5): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX, SearchService

### Community 158 - "merge-and-seed.ts"
Cohesion: 0.33
Nodes (7): MANIFEST_JSON, applyImagesToSections(), main(), mergeManifestIntoSeed(), runSeed(), SECTION_TYPES_WITH_IMAGE, sortCloudinaryUrls()

### Community 160 - "wishlist.dto.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 162 - "part-orders.service.ts"
Cohesion: 0.14
Nodes (16): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+8 more)

### Community 163 - "bookings.controller.ts"
Cohesion: 0.43
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 169 - "shop-part-help.service.spec.ts"
Cohesion: 0.14
Nodes (5): ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES, ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema

### Community 170 - "serviceable-pincodes.module.ts"
Cohesion: 0.29
Nodes (3): ServiceablePincodeDocument, ServiceablePincodeSchema, ServiceablePincodesModule

### Community 176 - "technician-onboarding.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

## Knowledge Gaps
- **34 isolated node(s):** `FIXXER_LOCKED`, `APPROVED`, `CANCELLED`, `PAID`, `PAYABLE` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1089 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **97 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `bookings.service.ts`, `spare-parts.service.ts`, `package.json`, `booking.schema.ts`, `SearchService`, `leads.service.ts`, `SettlementsService`, `@nestjs/swagger`, `admin.controller.ts`, `performance-summary.service.spec.ts`, `dependencies`, `appliance.schema.ts`, `home-data.integration.spec.ts`, `part-orders.service.ts`, `bookings.controller.ts`, `GstService`, `shop-part-help.service.spec.ts`, `serviceable-pincodes.module.ts`, `checkout.service.ts`, `technician-onboarding.controller.ts`, `checkout.service.ts`, `technician-jobs.controller.ts`, `fixxer-code.ts`, `SparePartsService`, `shop.module.ts`, `booking.schema.ts`, `gst.service.ts`, `bill-email.service.ts`, `app.controller.ts`, `TechnicianEngineService`, `auth.controller.ts`, `AddCartItemDto`, `case-promise.dto.ts`, `@nestjs/mongoose`, `AppliancesService`, `admin.module.ts`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **What connects `FIXXER_LOCKED`, `APPROVED`, `CANCELLED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.14039408866995073 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `booking.schema.ts` to `bookings.service.ts`, `spare-parts.service.ts`, `package.json`, `leads.service.ts`, `@nestjs/swagger`, `performance-summary.service.spec.ts`, `dependencies`, `appliance.schema.ts`, `home-data.integration.spec.ts`, `TechniciansService`, `part-orders.service.ts`, `shop-part-help.service.spec.ts`, `serviceable-pincodes.module.ts`, `@nestjs/common`, `seed-allowed-pincodes.ts`, `checkout.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `cart.schema.ts`, `seed-5000-parts.js`, `SparePartsService`, `shop.module.ts`, `booking.schema.ts`, `dotenv`, `seed-spare-parts-v2.js`, `seed-spare-parts.js`, `bill-email.service.ts`, `settlement.ts`, `TechnicianEngineService`, `seed.js`, `AddCartItemDto`, `case-promise.dto.ts`, `@nestjs/mongoose`, `AppliancesService`, `fix-spare-part-unit-prices.js`, `admin.module.ts`, `part-order.schema.ts`, `seed-services.js`, `seed-appliances.js`, `seed-admin.js`, `booking-change-history.ts`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08289473684210526 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `bookings.service.ts`, `spare-parts.service.ts`, `package.json`, `booking.schema.ts`, `leads.service.ts`, `performance-summary.service.spec.ts`, `dependencies`, `appliance.schema.ts`, `home-data.integration.spec.ts`, `part-orders.service.ts`, `shop-part-help.service.spec.ts`, `serviceable-pincodes.module.ts`, `@nestjs/common`, `checkout.service.ts`, `cart.schema.ts`, `SparePartsService`, `shop.module.ts`, `booking.schema.ts`, `bill-email.service.ts`, `AddCartItemDto`, `case-promise.dto.ts`, `AppliancesService`, `admin.module.ts`, `part-order.schema.ts`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `UpdateOpsPendingWorkDto` be split into smaller, more focused modules?**
  _Cohesion score 0.05919661733615222 - nodes in this community are weakly interconnected._