# Graph Report - fixer-backend  (2026-12-18)

## Corpus Check
- 374 files · ~223,463 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3667 nodes · 10194 edges · 232 communities (96 shown, 136 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 515 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0f4ab469`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- @nestjs/mongoose
- mongoose
- email.service.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- technician-platform.module.ts
- Param
- appliance.dto.ts
- BookingsService
- booking.schema.ts
- technician-schedule.ts
- auth.module.ts
- leads.service.ts
- technician-jobs.controller.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- visits.service.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- UsersService
- elasticsearch
- TechnicianOnboardingController
- bill-email.service.ts
- PartOrdersService
- .buildQuote
- JobCompletionService
- TechnicianPartRequestsController
- gst.service.ts
- TechnicianAuthService
- CasePromiseController
- build-shop-api-docx.py
- scripts
- Param
- admin.module.ts
- elasticsearch
- compilerOptions
- AuthService
- auth.module.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- TechniciansController
- technician-jobs.controller.ts
- erp.service.ts
- PerformanceSummaryController
- shop.module.ts
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- create-part-order.dto.ts
- wishlist.dto.ts
- JobSheetService
- steps
- performance-summary.service.ts
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- OpsQueueService
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- JobDispatchService
- TechniciansService
- TechnicianEngineService
- seed-spare-parts.js
- Prop
- paths.ts
- bookings.service.ts
- PartOrdersController
- app.controller.ts
- TechnicianJobsService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- SparePartsService
- ServicesService
- CreateShopPartHelpDto
- VisitsController
- TechnicianSparePartsController
- TechnicianPartRequestOperationDto
- job-sheet-defaults.ts
- RecordSettlementPaymentDto
- JobCompletionService
- UpdateOrderBillDto
- OffersService
- jest
- booking-change-history.ts
- AppliancesService
- SparePartsController
- fix-spare-part-unit-prices.js
- eslint.config.mjs
- erp-scope.spec.ts
- TechnicianProfileController
- part-order.schema.ts
- SettlementsService
- ShopPartHelpQueryDto
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EarningsService
- notifications.service.ts
- BookingSlotShiftScheduler
- InstallationController
- fixxer-autodeploy.sh
- settlements.service.ts
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- quality-checks.sh
- assertValidCalendarDate
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- TechnicianVerificationService
- BookingsController
- SubmitFeedbackDto
- FeedbackService
- .bulkUpload
- EmailPreviewController
- UpdateFeedbackFollowUpDto
- shop-part-help.service.spec.ts
- .findOne
- SettlementStatus
- FeedbackController
- bookings.controller.ts
- ErpController
- technician-auth.service.ts
- .create
- Prop

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 168 edges
2. `mongoose` - 147 edges
3. `@nestjs/mongoose` - 144 edges
4. `BookingsService` - 90 edges
5. `CurrentTechnician` - 62 edges
6. `BookingDocument` - 60 edges
7. `Booking` - 58 edges
8. `AdminController` - 58 edges
9. `Roles()` - 57 edges
10. `@nestjs/swagger` - 54 edges

## Surprising Connections (you probably didn't know these)
- `computeInvoiceTotals()` --calls--> `breakdownInvoice()`  [EXTRACTED]
  src/part-orders/part-orders.service.ts → src/gst/gst.engine.ts
- `AdminPartRequestsController` --references--> `Roles()`  [EXTRACTED]
  src/visits/part-requests-admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `buildJobsService()` --calls--> `TechnicianJobsService`  [EXTRACTED]
  src/technician-platform/jobs/technician-activity-status.spec.ts → src/technician-platform/jobs/technician-jobs.service.ts

## Import Cycles
- None detected.

## Communities (232 total, 136 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.12
Nodes (5): AdminController, parseServiceDay(), toSlot(), BranchScopedRequest, SlotEligibility

### Community 3 - "@nestjs/mongoose"
Cohesion: 0.14
Nodes (21): mongodb-memory-server, @nestjs/mongoose, @nestjs/testing, BookingSchema, MapApplianceInput, GstService, ServiceablePincodeDocument, ServiceablePincodesService (+13 more)

### Community 4 - "mongoose"
Cohesion: 0.05
Nodes (25): mongoose, PINCODES, OnboardingAnalyticsService, OnboardingProgressHelper, OnboardingStatusResponse, JOINING_FEE_AMOUNT, ONBOARDING_CALL_COST, ONBOARDING_EVENTS (+17 more)

### Community 5 - "email.service.ts"
Cohesion: 0.13
Nodes (17): RFC-2047, @azure/communication-email@^1.1.0, @azure/communication-email, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, encodeAddress() (+9 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.09
Nodes (22): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY, ApplianceType (+14 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.08
Nodes (3): QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (60): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+52 more)

### Community 10 - "technician-platform.module.ts"
Cohesion: 0.06
Nodes (30): AppModule, AuthModule, BookingsModule, Booking, OPS_PENDING_REASONS, CasePromiseModule, CustomerAppliancesModule, ErpModule (+22 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.21
Nodes (18): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+10 more)

### Community 13 - "BookingsService"
Cohesion: 0.09
Nodes (11): BookingAuditContext, BookingsService, getServiceNow(), statusRequiresTechnician(), isTechOccupyingStatus(), describeSlotClash(), formatServiceTime(), isFixxerStaff() (+3 more)

### Community 14 - "booking.schema.ts"
Cohesion: 0.12
Nodes (25): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+17 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.10
Nodes (31): assertNotInPast(), assertValidSlot(), cascade(), freeSlots(), holdingWindowsSorted(), holdsSlot(), isMovable(), isWithinWorkingHours() (+23 more)

### Community 16 - "auth.module.ts"
Cohesion: 0.29
Nodes (5): JwtStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "technician-jobs.controller.ts"
Cohesion: 0.28
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 19 - "technician-engine.ts"
Cohesion: 0.10
Nodes (34): activeJobQuery(), assertAssignableTechnician(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob(), assertCanEditJobSheet() (+26 more)

### Community 22 - "class-validator"
Cohesion: 0.14
Nodes (5): class-transformer@^0.5.1, class-transformer, class-validator, FEEDBACK_FOLLOW_UP_STATUSES, UpdateOpsSettingsDto

### Community 23 - "@nestjs/swagger"
Cohesion: 0.26
Nodes (8): @nestjs/common, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH, CreateOfferDto

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "visits.service.ts"
Cohesion: 0.06
Nodes (22): partsFromVisits(), BookingDocument, SparePart, SparePartDocument, SparePartSchema, resolveTechnicianId(), SELF_PART_PLATFORM_FEE, JobSheetSaveBody (+14 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, axios@^1.16.1, bcrypt@^6.0.0, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4, google-auth-library@^11.1.0 (+29 more)

### Community 29 - "UsersService"
Cohesion: 0.15
Nodes (4): TokenService, UserDocument, isDuplicateKey(), UsersService

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "bill-email.service.ts"
Cohesion: 0.15
Nodes (19): BillEmailService, buildInvoicePdf(), inr(), InvoicePdfInput, partWarrantyNote(), appBase(), BookingMailInput, buildAssignmentEmail() (+11 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.07
Nodes (21): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+13 more)

### Community 34 - ".buildQuote"
Cohesion: 0.08
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 37 - "gst.service.ts"
Cohesion: 0.06
Nodes (43): GstController, GstBreakdownDto, GstExtractDto, GstLineDto, applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax() (+35 more)

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "admin.module.ts"
Cohesion: 0.11
Nodes (17): AdminModule, CustomerAppliance, CustomerApplianceDocument, CustomerApplianceSchema, FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument (+9 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 47 - "auth.module.ts"
Cohesion: 0.12
Nodes (6): @nestjs/jwt, EmailOtpService, EmailService, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.15
Nodes (20): isImageFile(), listImageFiles(), SEED_JSON, buildSkuIndex(), loadSeedProducts(), slugForSku(), AcStockType, AcStockUploadFile (+12 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildHighlights(), buildProduct(), buildTechnicalDescription(), calcPrice(), coolingBtu(), DATA_JSON (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 52 - "CartController"
Cohesion: 0.11
Nodes (4): CartController, AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 53 - "checkout.service.ts"
Cohesion: 0.10
Nodes (21): InstallationOption, InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, applianceToShopCard(), applyDiscount() (+13 more)

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.13
Nodes (9): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto (+1 more)

### Community 56 - "erp.service.ts"
Cohesion: 0.11
Nodes (20): branchFilter(), CasePromiseQueryDto, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES, CasePromise, CasePromiseDocument, CasePromiseSchema, CasePromiseStatus (+12 more)

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.07
Nodes (9): PerformanceSummaryController, PerformanceSummaryQueryDto, PerformanceSummaryScheduler, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate() (+1 more)

### Community 58 - "shop.module.ts"
Cohesion: 0.08
Nodes (25): AppliancesModule, Appliance, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec (+17 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.12
Nodes (21): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+13 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.18
Nodes (12): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+4 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.20
Nodes (3): ApplianceOrderItemDto, ContactDataDto, OrderItemDto

### Community 63 - "wishlist.dto.ts"
Cohesion: 0.16
Nodes (5): AddWishlistItemDto, SoftWishlistSnapshotDto, SyncWishlistDto, WishlistItemIdParams, WishlistItemRefDto

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "performance-summary.service.ts"
Cohesion: 0.12
Nodes (28): supertest, PerformanceSummaryModule, ACTIVE_BOOKING_STATUSES, DateWindow, PerformanceSummaryGenerationStatus, COMPLETED, FAILED, PREPARING (+20 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.09
Nodes (7): SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopController, ShopMaintenanceGuard, ShopSettingsService

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.18
Nodes (21): downloadImage(), extFromUrl(), IMAGE_EXT, normalizeImageUrl(), sleep(), filterAndRankImageUrls(), imageContentKey(), isProductImageUrl() (+13 more)

### Community 70 - "OpsQueueService"
Cohesion: 0.05
Nodes (11): UpdateOpsPendingWorkDto, OpsController, OpsQueueScheduler, formatAge(), OpsQueueService, OpsSettingsService, OpsThresholds, DEFAULT_OPS_THRESHOLDS (+3 more)

### Community 72 - "ServiceablePincode"
Cohesion: 0.10
Nodes (3): CreateServiceablePincodeDto, UpdateServiceablePincodeDto, ServiceablePincode

### Community 73 - "dotenv"
Cohesion: 0.12
Nodes (9): dotenv@^17.4.2, serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry() (+1 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "JobDispatchService"
Cohesion: 0.12
Nodes (3): DispatchEscalationScheduler, JobDispatchService, build()

### Community 77 - "TechnicianEngineService"
Cohesion: 0.13
Nodes (6): liveJobQuery(), TechnicianEngineService, buildJobsService(), buildProfile(), buildService(), TechnicianProfileService

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "Prop"
Cohesion: 0.19
Nodes (6): MoneyModule, MoneyService, Receipt, RECEIPT_METHODS, ReceiptDocument, ReceiptSchema

### Community 80 - "paths.ts"
Cohesion: 0.14
Nodes (27): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+19 more)

### Community 81 - "bookings.service.ts"
Cohesion: 0.17
Nodes (16): AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES, sealCode(), decryptFixxerCode(), encryptionKey() (+8 more)

### Community 84 - "TechnicianJobsService"
Cohesion: 0.11
Nodes (7): omitTechnicianForbiddenBookingFields(), assertAssignmentAccepted(), categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories(), presentTechnicianBooking(), TechnicianJobsService

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 88 - "CartService"
Cohesion: 0.24
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 89 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 91 - "SparePartsService"
Cohesion: 0.11
Nodes (4): AdminService, makeService(), literalSearchRegex(), SparePartsService

### Community 92 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 96 - "TechnicianPartRequestOperationDto"
Cohesion: 0.26
Nodes (9): CashReceiptDto, AdminCreatePartRequestDto, CreateTechnicianPartRequestDto, TechnicianPartRequestHandoverDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto (+1 more)

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.33
Nodes (8): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), VISIT_CATEGORY

### Community 98 - "RecordSettlementPaymentDto"
Cohesion: 0.17
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (13): AdminOffersController, OffersController, OffersModule, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES (+5 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking-change-history.ts"
Cohesion: 0.24
Nodes (7): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), TECHNICIAN_OMIT_BOOKING_FIELDS

### Community 104 - "AppliancesService"
Cohesion: 0.11
Nodes (9): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesService, ApplianceResponseDto, ApplianceDocument (+1 more)

### Community 105 - "SparePartsController"
Cohesion: 0.06
Nodes (6): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX, SearchService, SparePartsController

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "erp-scope.spec.ts"
Cohesion: 0.24
Nodes (3): @nestjs/core, BRANCH_SCOPE_KEY, BranchScopeGuard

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

### Community 121 - "notifications.service.ts"
Cohesion: 0.28
Nodes (3): Notification, NotificationDocument, NotificationSchema

### Community 127 - "settlements.service.ts"
Cohesion: 0.12
Nodes (14): @nestjs/schedule, SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING, SUCCESS, SettlementScheduler, AuthenticatedAdmin (+6 more)

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 173 - "shop-part-help.service.spec.ts"
Cohesion: 0.19
Nodes (6): ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema, ShopPartHelpModule, SparePartsModule, USER_PUBLIC_POPULATE

### Community 186 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 200 - "bookings.controller.ts"
Cohesion: 0.43
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 233 - "technician-auth.service.ts"
Cohesion: 0.08
Nodes (11): bcrypt, bcrypt, mongoose, UserSchema, OtpService, AuthTokens, OtpSession, OtpSessionDocument (+3 more)

### Community 239 - "Prop"
Cohesion: 0.60
Nodes (3): ServicePerformanceBreakdown, ServicePerformanceMetricBreakdown, TechnicianPerformanceBreakdown

## Knowledge Gaps
- **34 isolated node(s):** `FIXXER_LOCKED`, `FAILED`, `NOT_INITIATED`, `PENDING`, `SUCCESS` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1113 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **136 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `mongoose` connect `mongoose` to `@nestjs/mongoose`, `spare-parts.service.ts`, `package.json`, `technician-platform.module.ts`, `booking.schema.ts`, `technician-schedule.ts`, `leads.service.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `PartOrdersService`, `gst.service.ts`, `admin.module.ts`, `shop-part-help.service.spec.ts`, `auth.module.ts`, `seed-appliances.ts`, `checkout.service.ts`, `erp.service.ts`, `shop.module.ts`, `scripts/seed-appliances.js`, `seed-5000-parts.js`, `performance-summary.service.ts`, `shop.module.ts`, `OpsQueueService`, `dotenv`, `seed-spare-parts-v2.js`, `JobDispatchService`, `TechniciansService`, `TechnicianEngineService`, `seed-spare-parts.js`, `Prop`, `bookings.service.ts`, `seed.js`, `OffersService`, `booking-change-history.ts`, `AppliancesService`, `technician-auth.service.ts`, `fix-spare-part-unit-prices.js`, `erp-scope.spec.ts`, `part-order.schema.ts`, `seed-services.js`, `seed-appliances.js`, `notifications.service.ts`, `settlements.service.ts`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **What connects `FIXXER_LOCKED`, `FAILED`, `NOT_INITIATED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.12312312312312312 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/common` connect `@nestjs/swagger` to `@nestjs/mongoose`, `mongoose`, `email.service.ts`, `spare-parts.service.ts`, `package.json`, `technician-platform.module.ts`, `assertValidCalendarDate`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `technician-jobs.controller.ts`, `technician-engine.ts`, `admin.controller.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `PartOrdersService`, `gst.service.ts`, `admin.module.ts`, `shop-part-help.service.spec.ts`, `auth.module.ts`, `checkout.service.ts`, `technician-jobs.controller.ts`, `erp.service.ts`, `PerformanceSummaryController`, `shop.module.ts`, `performance-summary.service.ts`, `shop.module.ts`, `OpsQueueService`, `bookings.controller.ts`, `JobDispatchService`, `TechnicianEngineService`, `Prop`, `bookings.service.ts`, `app.controller.ts`, `auth.controller.ts`, `SparePartsService`, `RecordSettlementPaymentDto`, `OffersService`, `AppliancesService`, `SparePartsController`, `technician-auth.service.ts`, `erp-scope.spec.ts`, `notifications.service.ts`, `settlements.service.ts`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Should `@nestjs/mongoose` be split into smaller, more focused modules?**
  _Cohesion score 0.1382488479262673 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `mongoose`, `spare-parts.service.ts`, `package.json`, `technician-platform.module.ts`, `booking.schema.ts`, `technician-schedule.ts`, `leads.service.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `PartOrdersService`, `admin.module.ts`, `shop-part-help.service.spec.ts`, `auth.module.ts`, `checkout.service.ts`, `erp.service.ts`, `shop.module.ts`, `performance-summary.service.ts`, `shop.module.ts`, `OpsQueueService`, `Prop`, `bookings.service.ts`, `OffersService`, `AppliancesService`, `technician-auth.service.ts`, `part-order.schema.ts`, `notifications.service.ts`, `settlements.service.ts`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `mongoose` be split into smaller, more focused modules?**
  _Cohesion score 0.049689440993788817 - nodes in this community are weakly interconnected._