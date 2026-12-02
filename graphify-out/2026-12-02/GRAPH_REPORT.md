# Graph Report - fixer-backend  (2026-12-02)

## Corpus Check
- 344 files · ~190,829 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 5, .example 3, .conf 1)

## Summary
- 3478 nodes · 9465 edges · 193 communities (99 shown, 94 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 493 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3050eb78`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- appliance.dto.ts
- @nestjs/mongoose
- part-orders.service.ts
- OpsQueueService
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- CartService
- Booking
- ShopSettingsService
- BookingsService
- FeedbackService
- technician-schedule.ts
- UsersService
- leads.service.ts
- admin.module.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- BookingDocument
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- SettlementsController
- elasticsearch
- TechnicianOnboardingService
- ServicesService
- recalc-technician-earnings.ts
- CreateCheckoutDto
- JobCompletionService
- ShopProductType
- GstBreakdownDto
- TechnicianAuthService
- TechnicianEngineService
- build-shop-api-docx.py
- scripts
- PartOrdersService
- mongoose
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
- appliance.schema.ts
- PerformanceSummaryController
- steps
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- CreatePartOrderDto
- RecordSettlementPaymentDto
- .generateInvoiceData
- settlement.ts
- AdminService
- part-order.schema.ts
- scrape-product-images.ts
- WishlistController
- cart.service.ts
- NotificationsController
- UpdateServiceablePincodeDto
- dotenv
- seed-spare-parts-v2.js
- AuthService
- SettlementsService
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- EarningsController
- settlement.scheduler.ts
- app.controller.ts
- booking-change-history.ts
- seed.js
- ref_mongodb
- TechnicianDashboardController
- PartOrdersController
- seed-performance-test-data.ts
- TechniciansService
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
- .update
- assertValidCalendarDate
- BookingsController
- seed-admin.js
- seed-allowed-pincodes.ts
- SparePartsService
- CustomerServiceHistoryService
- fixxer-autodeploy.sh
- overrides
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- shop-part-help.service.ts
- OpsController
- InstallationService
- JobDispatchService
- TechniciansService
- seed-settlement-test-data.ts
- main.ts
- CreateShopPartHelpDto
- ShopPartHelpService
- ServiceablePincode
- CheckoutController
- TechnicianOnboardingService
- fixxer-code.ts
- QuoteShopPartHelpDto
- SubmitFeedbackDto
- wishlist.dto.ts
- cart.schema.ts
- UpdateFeedbackFollowUpDto
- RejectApplicationDto
- SettlementReconciliationStatus

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 155 edges
2. `@nestjs/mongoose` - 136 edges
3. `mongoose` - 133 edges
4. `BookingsService` - 86 edges
5. `CurrentTechnician` - 62 edges
6. `AdminController` - 57 edges
7. `BookingDocument` - 56 edges
8. `TechniciansService` - 53 edges
9. `Booking` - 53 edges
10. `@nestjs/swagger` - 51 edges

## Surprising Connections (you probably didn't know these)
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `toSlot()` --calls--> `assertValidSlot()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/technician-engine/technician-schedule.ts
- `sealCode()` --calls--> `issueFixxerCode()`  [EXTRACTED]
  src/bookings/bookings.state-machine.spec.ts → src/bookings/fixxer-code.ts
- `assertValidSlot()` --calls--> `TechnicianEngineError`  [EXTRACTED]
  src/technician-engine/technician-schedule.ts → src/technician-engine/technician-engine.ts
- `assertNotInPast()` --calls--> `TechnicianEngineError`  [EXTRACTED]
  src/technician-engine/technician-schedule.ts → src/technician-engine/technician-engine.ts

## Import Cycles
- None detected.

## Communities (193 total, 94 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.15
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 2 - "appliance.dto.ts"
Cohesion: 0.05
Nodes (27): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesController, AppliancesService, ApplianceResponseDto (+19 more)

### Community 3 - "@nestjs/mongoose"
Cohesion: 0.15
Nodes (23): mongodb-memory-server, mongoose, @nestjs/mongoose, @nestjs/testing, AssignSlotInput, SLOT_END_MINUTES, BookingSchema, MapApplianceInput (+15 more)

### Community 4 - "part-orders.service.ts"
Cohesion: 0.17
Nodes (20): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+12 more)

### Community 5 - "OpsQueueService"
Cohesion: 0.22
Nodes (4): OpsQueueScheduler, formatAge(), OpsQueueService, OpsThresholds

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.11
Nodes (19): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, ApplianceType, ApplianceTypeDocument (+11 more)

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (59): author, passport-local@^1.0.0, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0 (+51 more)

### Community 9 - "CartService"
Cohesion: 0.24
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 10 - "Booking"
Cohesion: 0.06
Nodes (29): partsFromVisits(), SparePart, SparePartDocument, SparePartSchema, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument, PartInventoryTransactionSchema (+21 more)

### Community 12 - "ShopSettingsService"
Cohesion: 0.15
Nodes (5): SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopSettingsService

### Community 13 - "BookingsService"
Cohesion: 0.07
Nodes (5): BookingAuditContext, BookingsService, getServiceNow(), isTechOccupyingStatus(), SlotEligibility

### Community 15 - "technician-schedule.ts"
Cohesion: 0.07
Nodes (36): assertNotInPast(), assertValidSlot(), cascade(), describeSlotClash(), formatServiceTime(), freeSlots(), holdingWindowsSorted(), holdsSlot() (+28 more)

### Community 16 - "UsersService"
Cohesion: 0.12
Nodes (9): bcrypt, @nestjs/jwt, EmailOtpService, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema, AuthTokens, RefreshTokenDocument (+1 more)

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "admin.module.ts"
Cohesion: 0.08
Nodes (22): AdminModule, AppliancesModule, ApplianceSchema, AuthModule, BookingSlotShiftScheduler, BookingsModule, CustomerAppliancesModule, FeedbackModule (+14 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.09
Nodes (39): activeJobQuery(), assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob() (+31 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.06
Nodes (10): TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController, TECHNICIAN_PART_REQUEST_STATUSES (+2 more)

### Community 22 - "class-validator"
Cohesion: 0.12
Nodes (4): class-transformer, class-validator, FeedbackFollowUpQueryDto, FEEDBACK_FOLLOW_UP_STATUSES

### Community 23 - "@nestjs/swagger"
Cohesion: 0.22
Nodes (10): @nestjs/common, @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH (+2 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "BookingDocument"
Cohesion: 0.08
Nodes (28): BookingDocument, CustomerApplianceDocument, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument, FeedbackFollowUpSchema, Feedback, FeedbackDocument (+20 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0 (+31 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 33 - "recalc-technician-earnings.ts"
Cohesion: 0.28
Nodes (12): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+4 more)

### Community 34 - "CreateCheckoutDto"
Cohesion: 0.14
Nodes (3): CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 36 - "ShopProductType"
Cohesion: 0.20
Nodes (7): ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 37 - "GstBreakdownDto"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 38 - "TechnicianAuthService"
Cohesion: 0.09
Nodes (5): TechnicianAuthController, TechnicianAuthService, OtpService, TokenService, OtpSessionDocument

### Community 39 - "TechnicianEngineService"
Cohesion: 0.10
Nodes (8): TechnicianEngineService, toHttp(), buildJobsService(), buildProfile(), buildService(), presentTechnicianBooking(), TechnicianJobsService, TechnicianProfileService

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.07
Nodes (28): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+20 more)

### Community 42 - "PartOrdersService"
Cohesion: 0.14
Nodes (5): isShopInvoicePosted(), isShopOrderCancellable(), PartOrdersService, PartOrder, PartOrderDocument

### Community 43 - "mongoose"
Cohesion: 0.04
Nodes (35): LIVE_JOB_STATUSES, OnboardingAnalyticsService, OnboardingProgressHelper, OnboardingStatusResponse, DispatchModule, AllowedPincode, AllowedPincodeDocument, AllowedPincodeSchema (+27 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 46 - "merge-and-seed.ts"
Cohesion: 0.22
Nodes (15): getArg(), getArgNumber(), parseArgs(), IMAGES_ROOT, applyImagesToSections(), main(), mergeManifestIntoSeed(), runSeed() (+7 more)

### Community 47 - "steps"
Cohesion: 0.09
Nodes (22): env, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, NEXT_PUBLIC_API_URL (+14 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.19
Nodes (16): buildSkuIndex(), loadSeedProducts(), slugForSku(), AcStockType, AcStockUploadItem, CloudinaryManifest, CloudinarySkuManifest, DescriptionSection (+8 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildTechnicalDescription(), coolingBtu(), DATA_JSON, DescriptionSection, DescriptionSectionType, loadProducts() (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.13
Nodes (20): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+12 more)

### Community 55 - "technician-onboarding.controller.ts"
Cohesion: 0.08
Nodes (10): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto (+2 more)

### Community 56 - "appliance.schema.ts"
Cohesion: 0.09
Nodes (19): Appliance, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec, Highlight, PerformanceSpecs (+11 more)

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.07
Nodes (11): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryController, PerformanceSummaryQueryDto, PerformanceSummaryScheduler, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate() (+3 more)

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
Cohesion: 0.19
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "CreatePartOrderDto"
Cohesion: 0.13
Nodes (6): plainText(), sanitizeContact(), ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "RecordSettlementPaymentDto"
Cohesion: 0.20
Nodes (6): AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto, RecordSettlementPaymentDto, RejectSettlementDto

### Community 64 - ".generateInvoiceData"
Cohesion: 0.13
Nodes (4): JobCompletionService, presentCompletionBooking(), JobSheetService, collectPartsFromVisits()

### Community 65 - "settlement.ts"
Cohesion: 0.26
Nodes (10): INVENTORY_PART_COMMISSION_RATE, buildTechnicianPayoutLines(), computeTechnicianSettlement(), earningDisplayLabel(), isSelfSourcedPart(), partLineAmount(), roundMoney(), SettlementPart (+2 more)

### Community 66 - "AdminService"
Cohesion: 0.11
Nodes (3): csv, excelCellValue(), AdminService

### Community 67 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.20
Nodes (18): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), skuImageDir() (+10 more)

### Community 70 - "cart.service.ts"
Cohesion: 0.23
Nodes (14): InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, money() (+6 more)

### Community 73 - "dotenv"
Cohesion: 0.20
Nodes (4): dotenv@^17.4.2, serviceablePincodes, dotenv, NON_OCCUPYING

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "AuthService"
Cohesion: 0.15
Nodes (4): AuthService, LocalStrategy, UserDocument, isDuplicateKey()

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.05
Nodes (36): RFC-2047, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService, encodeAddress(), encodeHeader() (+28 more)

### Community 80 - "paths.ts"
Cohesion: 0.19
Nodes (15): ENV_PATH, MANIFEST_JSON, PIPELINE_ROOT, SEED_JSON, STOCK_UPLOAD_JSON, VERIFY_REPORT_JSON, filterBySku(), loadStockUpload() (+7 more)

### Community 82 - "settlement.scheduler.ts"
Cohesion: 0.21
Nodes (5): SettlementScheduler, businessDate(), parseBusinessDate(), previousBusinessDate(), windowForBusinessDate()

### Community 84 - "booking-change-history.ts"
Cohesion: 0.12
Nodes (11): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS (+3 more)

### Community 85 - "seed.js"
Cohesion: 0.19
Nodes (12): cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs, mongoose, normalizeKey() (+4 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.25
Nodes (3): client, { MongoClient }, { MongoClient }

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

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
Cohesion: 0.13
Nodes (5): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX, SearchService

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (12): AdminOffersController, OffersController, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience (+4 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking.schema.ts"
Cohesion: 0.09
Nodes (32): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, Booking, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema (+24 more)

### Community 104 - "technician-jobs.controller.ts"
Cohesion: 0.28
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 105 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 107 - "ops-settings.service.ts"
Cohesion: 0.33
Nodes (5): DEFAULT_OPS_THRESHOLDS, OPS_SETTINGS_KEY, OpsSettings, OpsSettingsDocument, OpsSettingsSchema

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
Cohesion: 0.11
Nodes (23): EarningDocument, SettlementItem, SettlementItemClaimStatus, CLAIMED, FINALIZED, RELEASED, SettlementItemDocument, SettlementItemSchema (+15 more)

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

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 127 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 135 - "shop-part-help.service.ts"
Cohesion: 0.16
Nodes (5): ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES, ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema

### Community 138 - "JobDispatchService"
Cohesion: 0.14
Nodes (3): DispatchEscalationScheduler, JobDispatchService, build()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "main.ts"
Cohesion: 0.19
Nodes (6): AppModule, JwtStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 157 - "fixxer-code.ts"
Cohesion: 0.29
Nodes (9): sealCode(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey(), fixxerCodesMatch(), issueFixxerCode(), SECRET_FIELDS (+1 more)

### Community 160 - "wishlist.dto.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 161 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 166 - "SettlementReconciliationStatus"
Cohesion: 0.50
Nodes (4): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING

## Knowledge Gaps
- **34 isolated node(s):** `CLAIMED`, `FINALIZED`, `RELEASED`, `FAILED`, `NOT_INITIATED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1049 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **94 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/swagger` to `appliance.dto.ts`, `@nestjs/mongoose`, `part-orders.service.ts`, `OpsQueueService`, `spare-parts.service.ts`, `shop-part-help.service.ts`, `package.json`, `Booking`, `JobDispatchService`, `ShopSettingsService`, `UsersService`, `main.ts`, `admin.module.ts`, `leads.service.ts`, `technician-engine.ts`, `admin.controller.ts`, `BookingDocument`, `dependencies`, `ShopProductType`, `GstBreakdownDto`, `TechnicianEngineService`, `mongoose`, `technician-onboarding.controller.ts`, `PerformanceSummaryController`, `RecordSettlementPaymentDto`, `cart.service.ts`, `AuthService`, `bill-email.service.ts`, `settlement.scheduler.ts`, `app.controller.ts`, `SparePartsService`, `OffersService`, `booking.schema.ts`, `technician-jobs.controller.ts`, `auth.controller.ts`, `ops-settings.service.ts`, `settlements.service.ts`, `assertValidCalendarDate`?**
  _High betweenness centrality (0.177) - this node is a cross-community bridge._
- **What connects `CLAIMED`, `FINALIZED`, `RELEASED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.14717741935483872 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `@nestjs/mongoose` to `appliance.dto.ts`, `part-orders.service.ts`, `spare-parts.service.ts`, `shop-part-help.service.ts`, `package.json`, `Booking`, `JobDispatchService`, `ShopSettingsService`, `UsersService`, `leads.service.ts`, `BookingDocument`, `dependencies`, `recalc-technician-earnings.ts`, `cart.schema.ts`, `ShopProductType`, `TechnicianEngineService`, `mongoose`, `seed-appliances.ts`, `appliance.schema.ts`, `seed-5000-parts.js`, `part-order.schema.ts`, `cart.service.ts`, `dotenv`, `seed-spare-parts-v2.js`, `seed-spare-parts.js`, `bill-email.service.ts`, `booking-change-history.ts`, `seed.js`, `TechniciansService`, `OffersService`, `booking.schema.ts`, `fix-spare-part-unit-prices.js`, `ops-settings.service.ts`, `settlements.service.ts`, `seed-services.js`, `seed-appliances.js`, `seed-admin.js`, `seed-allowed-pincodes.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `appliance.dto.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05078855920876771 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `appliance.dto.ts`, `part-orders.service.ts`, `spare-parts.service.ts`, `shop-part-help.service.ts`, `package.json`, `Booking`, `ShopSettingsService`, `UsersService`, `leads.service.ts`, `admin.module.ts`, `BookingDocument`, `dependencies`, `cart.schema.ts`, `ShopProductType`, `mongoose`, `appliance.schema.ts`, `part-order.schema.ts`, `cart.service.ts`, `bill-email.service.ts`, `OffersService`, `booking.schema.ts`, `ops-settings.service.ts`, `settlements.service.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `spare-parts.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10810810810810811 - nodes in this community are weakly interconnected._